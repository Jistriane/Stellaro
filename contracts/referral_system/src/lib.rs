#![no_std]
use soroban_sdk::{contract, contractevent, contractimpl, contracttype, Address, Env};

const TTL_THRESHOLD: u32 = 17_280;
const TTL_BUMP: u32 = 518_400;

#[contracttype]
pub enum DataKey {
    Admin,
    AuthorizedCaller(Address),
    Referrer(Address),
    ReferralCount(Address),
    ReferralVolume(Address),
}

#[contractevent]
pub struct ReferralRegistered {
    pub referrer: Address,
    pub referee: Address,
}

#[contract]
pub struct ReferralSystem;

#[contractimpl]
impl ReferralSystem {
    pub fn initialize(env: Env, admin: Address) {
        if env.storage().instance().has(&DataKey::Admin) {
            panic!("already initialized");
        }
        admin.require_auth();
        env.storage().instance().set(&DataKey::Admin, &admin);
        env.storage().instance().extend_ttl(TTL_THRESHOLD, TTL_BUMP);
    }

    pub fn authorize_caller(env: Env, caller: Address, contract: Address) {
        let admin: Address = env
            .storage()
            .instance()
            .get(&DataKey::Admin)
            .expect("not initialized");
        caller.require_auth();
        assert!(caller == admin, "unauthorized");
        env.storage()
            .instance()
            .set(&DataKey::AuthorizedCaller(contract), &true);
        env.storage().instance().extend_ttl(TTL_THRESHOLD, TTL_BUMP);
    }

    pub fn register_referral(env: Env, referrer: Address, referee: Address) {
        referee.require_auth();

        if env
            .storage()
            .persistent()
            .has(&DataKey::Referrer(referee.clone()))
        {
            panic!("already referred");
        }

        if referrer == referee {
            panic!("cannot refer self");
        }

        env.storage()
            .persistent()
            .set(&DataKey::Referrer(referee.clone()), &referrer);
        env.storage().persistent().extend_ttl(
            &DataKey::Referrer(referee.clone()),
            TTL_THRESHOLD,
            TTL_BUMP,
        );

        let mut count: u32 = env
            .storage()
            .persistent()
            .get(&DataKey::ReferralCount(referrer.clone()))
            .unwrap_or(0);
        count += 1;
        env.storage()
            .persistent()
            .set(&DataKey::ReferralCount(referrer.clone()), &count);
        env.storage().persistent().extend_ttl(
            &DataKey::ReferralCount(referrer.clone()),
            TTL_THRESHOLD,
            TTL_BUMP,
        );

        env.events()
            .publish_event(&ReferralRegistered { referrer, referee });
    }

    pub fn record_volume(env: Env, caller: Address, user: Address, amount: i128) {
        caller.require_auth();
        assert!(amount > 0, "amount must be positive");

        let is_authorized: bool = env
            .storage()
            .instance()
            .get(&DataKey::AuthorizedCaller(caller.clone()))
            .unwrap_or(false);
        assert!(is_authorized, "unauthorized caller");

        if let Some(referrer) = env
            .storage()
            .persistent()
            .get::<_, Address>(&DataKey::Referrer(user))
        {
            let vol_key = DataKey::ReferralVolume(referrer.clone());
            let vol: i128 = env.storage().persistent().get(&vol_key).unwrap_or(0);
            let new_vol = vol.checked_add(amount).expect("volume overflow");
            env.storage().persistent().set(&vol_key, &new_vol);
            env.storage()
                .persistent()
                .extend_ttl(&vol_key, TTL_THRESHOLD, TTL_BUMP);
        }
    }

    pub fn get_referrer(env: Env, referee: Address) -> Option<Address> {
        env.storage().persistent().get(&DataKey::Referrer(referee))
    }

    pub fn is_authorized_caller(env: Env, contract: Address) -> bool {
        env.storage()
            .instance()
            .get(&DataKey::AuthorizedCaller(contract))
            .unwrap_or(false)
    }

    pub fn get_fee_discount(env: Env, user: Address) -> u32 {
        if env.storage().persistent().has(&DataKey::Referrer(user)) {
            return 50;
        }
        0
    }
}

#[cfg(test)]
mod test {
    use super::*;
    #[cfg(not(target_arch = "wasm32"))]
    use soroban_sdk::testutils::Address as _;

    #[test]
    fn test_initialize_sets_admin() {
        let env = Env::default();
        env.mock_all_auths();
        let admin = Address::generate(&env);

        let id = env.register(ReferralSystem, ());
        let client = ReferralSystemClient::new(&env, &id);

        client.initialize(&admin);
    }

    #[test]
    #[should_panic(expected = "already initialized")]
    fn test_initialize_rejects_double_init() {
        let env = Env::default();
        env.mock_all_auths();
        let admin = Address::generate(&env);

        let id = env.register(ReferralSystem, ());
        let client = ReferralSystemClient::new(&env, &id);

        client.initialize(&admin);
        client.initialize(&admin);
    }

    #[test]
    fn test_authorize_caller_and_record_volume_happy_path() {
        let env = Env::default();
        env.mock_all_auths();
        let admin = Address::generate(&env);
        let caller = Address::generate(&env);
        let user = Address::generate(&env);
        let referrer = Address::generate(&env);

        let id = env.register(ReferralSystem, ());
        let client = ReferralSystemClient::new(&env, &id);

        client.initialize(&admin);
        client.authorize_caller(&admin, &caller);
        client.register_referral(&referrer, &user);

        client.record_volume(&caller, &user, &1000);
        assert!(client.is_authorized_caller(&caller));
    }

    #[test]
    #[should_panic(expected = "unauthorized")]
    fn test_record_volume_rejects_non_authorized_caller() {
        let env = Env::default();
        env.mock_all_auths();
        let admin = Address::generate(&env);
        let attacker = Address::generate(&env);
        let user = Address::generate(&env);

        let id = env.register(ReferralSystem, ());
        let client = ReferralSystemClient::new(&env, &id);

        client.initialize(&admin);
        client.record_volume(&attacker, &user, &100);
    }

    #[test]
    #[should_panic(expected = "amount must be positive")]
    fn test_record_volume_rejects_zero_amount() {
        let env = Env::default();
        env.mock_all_auths();
        let admin = Address::generate(&env);
        let caller = Address::generate(&env);
        let user = Address::generate(&env);

        let id = env.register(ReferralSystem, ());
        let client = ReferralSystemClient::new(&env, &id);

        client.initialize(&admin);
        client.authorize_caller(&admin, &caller);
        client.record_volume(&caller, &user, &0);
    }

    #[test]
    #[should_panic(expected = "amount must be positive")]
    fn test_record_volume_rejects_negative_amount() {
        let env = Env::default();
        env.mock_all_auths();
        let admin = Address::generate(&env);
        let caller = Address::generate(&env);
        let user = Address::generate(&env);

        let id = env.register(ReferralSystem, ());
        let client = ReferralSystemClient::new(&env, &id);

        client.initialize(&admin);
        client.authorize_caller(&admin, &caller);
        client.record_volume(&caller, &user, &-1);
    }

    #[test]
    fn test_record_volume_accumulates_for_referrer() {
        let env = Env::default();
        env.mock_all_auths();
        let admin = Address::generate(&env);
        let caller = Address::generate(&env);
        let user = Address::generate(&env);
        let referrer = Address::generate(&env);

        let id = env.register(ReferralSystem, ());
        let client = ReferralSystemClient::new(&env, &id);

        client.initialize(&admin);
        client.authorize_caller(&admin, &caller);
        client.register_referral(&referrer, &user);

        client.record_volume(&caller, &user, &500);
        client.record_volume(&caller, &user, &300);
        // Volume accumulates for the referrer of `user`
    }

    #[test]
    fn test_record_volume_requires_caller_auth() {
        let env = Env::default();
        env.mock_all_auths();
        let admin = Address::generate(&env);
        let caller = Address::generate(&env);
        let user = Address::generate(&env);

        let id = env.register(ReferralSystem, ());
        let client = ReferralSystemClient::new(&env, &id);

        client.initialize(&admin);
        client.authorize_caller(&admin, &caller);

        // Remove all mocked auth entries: record_volume must reject the call
        // because it requires caller.require_auth().
        env.mock_auths(&[]);
        assert!(client.try_record_volume(&caller, &user, &100).is_err());
    }

    #[test]
    #[should_panic(expected = "unauthorized")]
    fn test_authorize_caller_rejects_non_admin() {
        let env = Env::default();
        env.mock_all_auths();
        let admin = Address::generate(&env);
        let attacker = Address::generate(&env);
        let contract = Address::generate(&env);

        let id = env.register(ReferralSystem, ());
        let client = ReferralSystemClient::new(&env, &id);

        client.initialize(&admin);
        client.authorize_caller(&attacker, &contract);
    }
}
