#![no_std]
use soroban_sdk::{contract, contractevent, contractimpl, contracttype, token, Address, Env};
use token::{Client as TokenClient, StellarAssetClient};

const TTL_THRESHOLD: u32 = 17_280;
const TTL_BUMP: u32 = 518_400;

#[contracttype]
pub enum DataKey {
    Admin,
    NativeToken,
    SxlmToken,
    TotalStaked,
    UserStaked(Address),
}

#[contract]
pub struct LiquidStaking;

#[contractevent]
#[derive(Clone, Debug, Eq, PartialEq, PartialOrd, Ord)]
pub struct Stake {
    pub from: Address,
    pub amount: i128,
}

#[contractevent]
#[derive(Clone, Debug, Eq, PartialEq, PartialOrd, Ord)]
pub struct Unstake {
    pub from: Address,
    pub amount: i128,
}

#[contractimpl]
impl LiquidStaking {
    pub fn initialize(env: Env, admin: Address, native_token: Address, sxlm_token: Address) {
        if env.storage().instance().has(&DataKey::Admin) {
            panic!("already initialized");
        }
        admin.require_auth();
        env.storage().instance().set(&DataKey::Admin, &admin);
        env.storage()
            .instance()
            .set(&DataKey::NativeToken, &native_token);
        env.storage()
            .instance()
            .set(&DataKey::SxlmToken, &sxlm_token);
        env.storage().instance().set(&DataKey::TotalStaked, &0i128);
        env.storage().instance().extend_ttl(TTL_THRESHOLD, TTL_BUMP);
    }

    pub fn total_staked(env: Env) -> i128 {
        env.storage()
            .instance()
            .get(&DataKey::TotalStaked)
            .unwrap_or(0)
    }

    pub fn user_staked(env: Env, user: Address) -> i128 {
        env.storage()
            .persistent()
            .get(&DataKey::UserStaked(user))
            .unwrap_or(0)
    }

    pub fn stake(env: Env, sender: Address, amount: i128) {
        assert!(amount > 0, "amount must be positive");
        sender.require_auth();

        // 1. Transfer XLM (Native Token) from user to this contract
        let native_addr: Address = env.storage().instance().get(&DataKey::NativeToken).unwrap();
        let client = TokenClient::new(&env, &native_addr);
        client.transfer(&sender, env.current_contract_address(), &amount);

        // 2. Mint sXLM to user
        let sxlm_addr: Address = env.storage().instance().get(&DataKey::SxlmToken).unwrap();
        let sxlm_client = StellarAssetClient::new(&env, &sxlm_addr);
        sxlm_client.mint(&sender, &amount);

        // 3. Update state
        let mut total: i128 = Self::total_staked(env.clone());
        total += amount;
        env.storage().instance().set(&DataKey::TotalStaked, &total);
        env.storage().instance().extend_ttl(TTL_THRESHOLD, TTL_BUMP);

        let mut user_staked = Self::user_staked(env.clone(), sender.clone());
        user_staked += amount;
        env.storage()
            .persistent()
            .set(&DataKey::UserStaked(sender.clone()), &user_staked);
        env.storage().persistent().extend_ttl(
            &DataKey::UserStaked(sender.clone()),
            TTL_THRESHOLD,
            TTL_BUMP,
        );

        env.events().publish_event(&Stake {
            from: sender.clone(),
            amount,
        });
    }

    pub fn unstake(env: Env, sender: Address, amount: i128) {
        assert!(amount > 0, "amount must be positive");
        sender.require_auth();

        let user_staked = Self::user_staked(env.clone(), sender.clone());
        if user_staked < amount {
            panic!("insufficient staked balance");
        }

        // 1. Burn sXLM
        let sxlm_addr: Address = env.storage().instance().get(&DataKey::SxlmToken).unwrap();
        let sxlm_client = StellarAssetClient::new(&env, &sxlm_addr);
        sxlm_client.burn(&sender, &amount);

        // 2. Transfer XLM back to user
        let native_addr: Address = env.storage().instance().get(&DataKey::NativeToken).unwrap();
        let client = TokenClient::new(&env, &native_addr);
        client.transfer(&env.current_contract_address(), &sender, &amount);

        let new_user_staked = user_staked - amount;
        env.storage()
            .persistent()
            .set(&DataKey::UserStaked(sender.clone()), &new_user_staked);
        env.storage().persistent().extend_ttl(
            &DataKey::UserStaked(sender.clone()),
            TTL_THRESHOLD,
            TTL_BUMP,
        );

        let mut total: i128 = Self::total_staked(env.clone());
        total -= amount;
        env.storage().instance().set(&DataKey::TotalStaked, &total);
        env.storage().instance().extend_ttl(TTL_THRESHOLD, TTL_BUMP);

        env.events().publish_event(&Unstake {
            from: sender.clone(),
            amount,
        });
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
        env.mock_all_auths_allowing_non_root_auth();
        let admin = Address::generate(&env);
        let native_token = env
            .register_stellar_asset_contract_v2(admin.clone())
            .address();
        let sxlm = env
            .register_stellar_asset_contract_v2(admin.clone())
            .address();

        let id = env.register(LiquidStaking, ());
        let client = LiquidStakingClient::new(&env, &id);

        client.initialize(&admin, &native_token, &sxlm);
    }

    #[test]
    #[should_panic(expected = "already initialized")]
    fn test_initialize_rejects_double_init() {
        let env = Env::default();
        env.mock_all_auths_allowing_non_root_auth();
        let admin = Address::generate(&env);
        let native_token = env
            .register_stellar_asset_contract_v2(admin.clone())
            .address();
        let sxlm = env
            .register_stellar_asset_contract_v2(admin.clone())
            .address();

        let id = env.register(LiquidStaking, ());
        let client = LiquidStakingClient::new(&env, &id);

        client.initialize(&admin, &native_token, &sxlm);
        client.initialize(&admin, &native_token, &sxlm);
    }

    #[test]
    fn test_stake_and_unstake_happy_path() {
        let env = Env::default();
        env.mock_all_auths_allowing_non_root_auth();
        let admin = Address::generate(&env);
        let user = Address::generate(&env);
        let native_token = env
            .register_stellar_asset_contract_v2(admin.clone())
            .address();
        let sxlm_contract = env.register_stellar_asset_contract_v2(admin.clone());

        // Fund user with native token (XLM) so they can stake
        let native_client = StellarAssetClient::new(&env, &native_token);
        native_client.mint(&user, &5000);

        let id = env.register(LiquidStaking, ());
        let client = LiquidStakingClient::new(&env, &id);

        client.initialize(&admin, &native_token, &sxlm_contract.address());

        // Stake 1000 XLM
        client.stake(&user, &1000);
        assert_eq!(client.total_staked(), 1000);
        assert_eq!(client.user_staked(&user), 1000);

        // Unstake 400
        client.unstake(&user, &400);
        assert_eq!(client.total_staked(), 600);
        assert_eq!(client.user_staked(&user), 600);
    }

    #[test]
    #[should_panic(expected = "amount must be positive")]
    fn test_stake_rejects_zero_amount() {
        let env = Env::default();
        env.mock_all_auths_allowing_non_root_auth();
        let admin = Address::generate(&env);
        let user = Address::generate(&env);
        let native_token = env
            .register_stellar_asset_contract_v2(admin.clone())
            .address();
        let sxlm = env
            .register_stellar_asset_contract_v2(admin.clone())
            .address();

        // Fund user so balance check doesn't fire first
        let native_client = StellarAssetClient::new(&env, &native_token);
        native_client.mint(&user, &100);

        let id = env.register(LiquidStaking, ());
        let client = LiquidStakingClient::new(&env, &id);

        client.initialize(&admin, &native_token, &sxlm);
        client.stake(&user, &0);
    }

    #[test]
    #[should_panic(expected = "insufficient staked balance")]
    fn test_unstake_rejects_insufficient_balance() {
        let env = Env::default();
        env.mock_all_auths_allowing_non_root_auth();
        let admin = Address::generate(&env);
        let user = Address::generate(&env);
        let native_token = env
            .register_stellar_asset_contract_v2(admin.clone())
            .address();
        let sxlm = env
            .register_stellar_asset_contract_v2(admin.clone())
            .address();

        let native_client = StellarAssetClient::new(&env, &native_token);
        native_client.mint(&user, &100);

        let id = env.register(LiquidStaking, ());
        let client = LiquidStakingClient::new(&env, &id);

        client.initialize(&admin, &native_token, &sxlm);
        client.stake(&user, &100);
        client.unstake(&user, &200);
    }

    #[test]
    #[should_panic(expected = "amount must be positive")]
    fn test_unstake_rejects_zero_amount() {
        let env = Env::default();
        env.mock_all_auths_allowing_non_root_auth();
        let admin = Address::generate(&env);
        let user = Address::generate(&env);
        let native_token = env
            .register_stellar_asset_contract_v2(admin.clone())
            .address();
        let sxlm = env
            .register_stellar_asset_contract_v2(admin.clone())
            .address();

        let native_client = StellarAssetClient::new(&env, &native_token);
        native_client.mint(&user, &100);

        let id = env.register(LiquidStaking, ());
        let client = LiquidStakingClient::new(&env, &id);

        client.initialize(&admin, &native_token, &sxlm);
        client.stake(&user, &100);
        client.unstake(&user, &0);
    }
}
