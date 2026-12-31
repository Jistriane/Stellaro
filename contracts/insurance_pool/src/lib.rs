#![no_std]
use soroban_sdk::{contract, contractimpl, contracttype, token, Address, Env, IntoVal};

#[contracttype]
#[derive(Clone, Debug)]
pub struct Policy {
    pub id: u32,
    pub holder: Address,
    pub premium: i128,
    pub coverage_amount: i128,
    pub expiry: u32,
    pub active: bool,
}

#[contracttype]
pub enum DataKey {
    Admin,
    Token,
    VcRegistry,
    TotalShares,
    UserShares(Address),
    Policy(u32),
    PoliciesCount,
}

const TTL_THRESHOLD: u32 = 17_280;
const TTL_BUMP: u32 = 518_400;

#[contract]
pub struct InsurancePool;

#[contractimpl]
impl InsurancePool {
    pub fn initialize(env: Env, admin: Address, token: Address, vc_registry: Address) {
        if env.storage().instance().has(&DataKey::Admin) {
            panic!("already initialized");
        }
        admin.require_auth();
        env.storage().instance().set(&DataKey::Admin, &admin);
        env.storage().instance().set(&DataKey::Token, &token);
        env.storage()
            .instance()
            .set(&DataKey::VcRegistry, &vc_registry);
        env.storage().instance().set(&DataKey::TotalShares, &0i128);
        env.storage().instance().set(&DataKey::PoliciesCount, &0u32);
        env.storage().instance().extend_ttl(TTL_THRESHOLD, TTL_BUMP);
    }

    fn check_compliance(env: &Env, user: Address) {
        let registry_addr: Address = env
            .storage()
            .instance()
            .get(&DataKey::VcRegistry)
            .expect("vc registry not set");
        let is_valid: bool = env.invoke_contract(
            &registry_addr,
            &soroban_sdk::Symbol::new(env, "has_valid_vc"),
            soroban_sdk::vec![env, user.clone().into_val(env)],
        );
        if !is_valid {
            panic!("compliance failed: insurance services require KYC VC");
        }
    }

    pub fn deposit(env: Env, user: Address, amount: i128) {
        assert!(amount > 0, "amount must be positive");
        user.require_auth();
        Self::check_compliance(&env, user.clone());

        let token_addr: Address = env.storage().instance().get(&DataKey::Token).unwrap();
        let client = token::Client::new(&env, &token_addr);
        client.transfer(&user, env.current_contract_address(), &amount);

        let mut total_shares: i128 = env
            .storage()
            .instance()
            .get(&DataKey::TotalShares)
            .unwrap_or(0);
        let mut user_shares: i128 = env
            .storage()
            .persistent()
            .get(&DataKey::UserShares(user.clone()))
            .unwrap_or(0);

        user_shares += amount;
        total_shares += amount;

        env.storage()
            .persistent()
            .set(&DataKey::UserShares(user.clone()), &user_shares);
        env.storage().persistent().extend_ttl(
            &DataKey::UserShares(user.clone()),
            TTL_THRESHOLD,
            TTL_BUMP,
        );
        env.storage()
            .instance()
            .set(&DataKey::TotalShares, &total_shares);
        env.storage().instance().extend_ttl(TTL_THRESHOLD, TTL_BUMP);
    }

    pub fn register_policy(
        env: Env,
        holder: Address,
        premium: i128,
        coverage: i128,
        duration_ledgers: u32,
    ) -> u32 {
        assert!(premium > 0 && coverage > 0, "invalid policy amounts");
        holder.require_auth();
        Self::check_compliance(&env, holder.clone());

        let token_addr: Address = env.storage().instance().get(&DataKey::Token).unwrap();
        let client = token::Client::new(&env, &token_addr);

        // Pagar prêmio ao pool
        client.transfer(&holder, env.current_contract_address(), &premium);

        let mut total_shares: i128 = env
            .storage()
            .instance()
            .get(&DataKey::TotalShares)
            .unwrap_or(0);
        total_shares += premium;
        env.storage()
            .instance()
            .set(&DataKey::TotalShares, &total_shares);
        env.storage().instance().extend_ttl(TTL_THRESHOLD, TTL_BUMP);

        let mut count: u32 = env
            .storage()
            .instance()
            .get(&DataKey::PoliciesCount)
            .unwrap_or(0);
        count += 1;

        let policy = Policy {
            id: count,
            holder,
            premium,
            coverage_amount: coverage,
            expiry: env.ledger().sequence() + duration_ledgers,
            active: true,
        };

        env.storage()
            .instance()
            .set(&DataKey::Policy(count), &policy);
        env.storage()
            .instance()
            .set(&DataKey::PoliciesCount, &count);
        env.storage().instance().extend_ttl(TTL_THRESHOLD, TTL_BUMP);

        count
    }

    pub fn payout(env: Env, policy_id: u32) {
        let admin: Address = env.storage().instance().get(&DataKey::Admin).unwrap();
        admin.require_auth();

        let mut policy: Policy = env
            .storage()
            .instance()
            .get(&DataKey::Policy(policy_id))
            .expect("policy not found");
        if !policy.active {
            panic!("policy not active");
        }
        if env.ledger().sequence() > policy.expiry {
            panic!("policy expired");
        }

        let token_addr: Address = env.storage().instance().get(&DataKey::Token).unwrap();
        let client = token::Client::new(&env, &token_addr);

        client.transfer(
            &env.current_contract_address(),
            &policy.holder,
            &policy.coverage_amount,
        );

        policy.active = false;
        env.storage()
            .instance()
            .set(&DataKey::Policy(policy_id), &policy);
        env.storage().instance().extend_ttl(TTL_THRESHOLD, TTL_BUMP);
    }

    pub fn get_balance(env: Env, user: Address) -> i128 {
        env.storage()
            .persistent()
            .get(&DataKey::UserShares(user))
            .unwrap_or(0)
    }
}

#[cfg(test)]
mod test;
