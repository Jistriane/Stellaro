#![no_std]

use soroban_sdk::{contract, contractevent, contractimpl, contracttype, Address, Env};

#[contractevent]
pub struct LockEvent {
    pub event: bool,
}

#[contractevent]
pub struct UnlockEvent {
    pub event: bool,
}

#[derive(Clone)]
#[contracttype]
enum DataKey {
    Admin,
    Locked(Address),
}

const TTL_THRESHOLD: u32 = 17_280;
const TTL_BUMP: u32 = 518_400;

#[contract]
pub struct RiskLockContract;

#[contractimpl]
impl RiskLockContract {
    pub fn init(env: Env, admin: Address) {
        if env.storage().persistent().has(&DataKey::Admin) {
            panic!("already initialized");
        }
        // Exigir prova de posse do endereço admin
        admin.require_auth();
        env.storage().persistent().set(&DataKey::Admin, &admin);
        env.storage()
            .persistent()
            .extend_ttl(&DataKey::Admin, TTL_THRESHOLD, TTL_BUMP);
    }

    pub fn is_locked(env: Env, owner: Address) -> bool {
        env.storage()
            .persistent()
            .get::<DataKey, bool>(&DataKey::Locked(owner))
            .unwrap_or(false)
    }

    pub fn lock(env: Env, caller: Address, owner: Address) {
        let admin: Address = env
            .storage()
            .persistent()
            .get(&DataKey::Admin)
            .expect("admin not set");
        caller.require_auth();
        if caller != admin {
            panic!("not admin");
        }
        env.storage()
            .persistent()
            .set(&DataKey::Locked(owner.clone()), &true);
        env.storage()
            .persistent()
            .extend_ttl(&DataKey::Locked(owner), TTL_THRESHOLD, TTL_BUMP);
        env.events().publish_event(&LockEvent { event: true });
    }

    pub fn unlock(env: Env, caller: Address, owner: Address) {
        let admin: Address = env
            .storage()
            .persistent()
            .get(&DataKey::Admin)
            .expect("admin not set");
        caller.require_auth();
        if caller != admin {
            panic!("not admin");
        }
        env.storage()
            .persistent()
            .set(&DataKey::Locked(owner.clone()), &false);
        env.storage()
            .persistent()
            .extend_ttl(&DataKey::Locked(owner), TTL_THRESHOLD, TTL_BUMP);
        env.events().publish_event(&UnlockEvent { event: true });
    }
}

#[cfg(test)]
mod test;
