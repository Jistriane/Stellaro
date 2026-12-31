#![no_std]
use soroban_sdk::{contract, contractevent, contractimpl, contracttype, Address, Env, IntoVal};

const TTL_THRESHOLD: u32 = 17_280;
const TTL_BUMP: u32 = 518_400;

#[contractevent]
pub struct MintEvent {
    pub to: Address,
    pub amount: i128,
}

#[contractevent]
pub struct BurnEvent {
    pub from: Address,
    pub amount: i128,
}

#[contracttype]
pub enum DataKey {
    Admin,
    VcRegistry,
    TotalSupply,
    Balance(Address),
}

#[contract]
pub struct RwaTokenizer;

#[contractimpl]
impl RwaTokenizer {
    pub fn initialize(env: Env, admin: Address, vc_registry: Address) {
        if env.storage().instance().has(&DataKey::Admin) {
            panic!("already initialized");
        }
        admin.require_auth();
        env.storage().instance().set(&DataKey::Admin, &admin);
        env.storage()
            .instance()
            .set(&DataKey::VcRegistry, &vc_registry);
        env.storage().instance().set(&DataKey::TotalSupply, &0i128);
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
            panic!("compliance failed: user lacks valid KYC VC");
        }
    }

    pub fn mint(env: Env, caller: Address, to: Address, amount: i128) {
        if amount <= 0 {
            panic!("amount must be positive");
        }
        let admin: Address = env
            .storage()
            .instance()
            .get(&DataKey::Admin)
            .expect("not initialized");
        caller.require_auth();
        if caller != admin {
            panic!("unauthorized");
        }

        // Exigir KYC válido para o destinatário
        Self::check_compliance(&env, to.clone());

        let bal_key = DataKey::Balance(to.clone());
        let balance: i128 = env.storage().persistent().get(&bal_key).unwrap_or(0);
        let new_balance = balance.checked_add(amount).expect("balance overflow");
        env.storage().persistent().set(&bal_key, &new_balance);
        env.storage()
            .persistent()
            .extend_ttl(&bal_key, TTL_THRESHOLD, TTL_BUMP);

        let total_supply: i128 = env
            .storage()
            .instance()
            .get(&DataKey::TotalSupply)
            .unwrap_or(0);
        let new_supply = total_supply.checked_add(amount).expect("supply overflow");
        env.storage()
            .instance()
            .set(&DataKey::TotalSupply, &new_supply);
        env.storage().instance().extend_ttl(TTL_THRESHOLD, TTL_BUMP);

        env.events().publish_event(&MintEvent { to, amount });
    }

    pub fn burn(env: Env, from: Address, amount: i128) {
        if amount <= 0 {
            panic!("amount must be positive");
        }
        from.require_auth();

        let bal_key = DataKey::Balance(from.clone());
        let balance: i128 = env.storage().persistent().get(&bal_key).unwrap_or(0);
        if balance < amount {
            panic!("insufficient balance");
        }
        let new_balance = balance.checked_sub(amount).expect("balance underflow");
        env.storage().persistent().set(&bal_key, &new_balance);
        env.storage()
            .persistent()
            .extend_ttl(&bal_key, TTL_THRESHOLD, TTL_BUMP);

        let total_supply: i128 = env
            .storage()
            .instance()
            .get(&DataKey::TotalSupply)
            .unwrap_or(0);
        let new_supply = total_supply.checked_sub(amount).expect("supply underflow");
        env.storage()
            .instance()
            .set(&DataKey::TotalSupply, &new_supply);
        env.storage().instance().extend_ttl(TTL_THRESHOLD, TTL_BUMP);

        env.events().publish_event(&BurnEvent { from, amount });
    }

    pub fn balance_of(env: Env, owner: Address) -> i128 {
        env.storage()
            .persistent()
            .get(&DataKey::Balance(owner))
            .unwrap_or(0)
    }

    pub fn total_supply(env: Env) -> i128 {
        env.storage()
            .instance()
            .get(&DataKey::TotalSupply)
            .unwrap_or(0)
    }
}

#[cfg(test)]
mod test;
