#![no_std]
use soroban_sdk::{
    contract, contractevent, contractimpl, contracttype, token, Address, Env, IntoVal, Vec,
};

const TTL_THRESHOLD: u32 = 17_280;
const TTL_BUMP: u32 = 518_400;

#[contracttype]
pub enum DataKey {
    Admin,
    VaultToken,
    VcRegistry,
    Whitelisted(Address),
    Owners(Vec<Address>),
    Threshold,
    Balance(Address),
}

#[contractevent]
pub struct DepositEvent {
    pub institution: Address,
    pub amount: i128,
}

#[contractevent]
pub struct WithdrawEvent {
    pub institution: Address,
    pub amount: i128,
}

#[contract]
pub struct InstitutionalVault;

#[contractimpl]
impl InstitutionalVault {
    pub fn initialize(
        env: Env,
        admin: Address,
        token: Address,
        vc_registry: Address,
        owners: Vec<Address>,
        threshold: u32,
    ) {
        if env.storage().instance().has(&DataKey::Admin) {
            panic!("already initialized");
        }
        if threshold == 0 || threshold > owners.len() {
            panic!("invalid threshold");
        }
        admin.require_auth();
        env.storage().instance().set(&DataKey::Admin, &admin);
        env.storage().instance().set(&DataKey::VaultToken, &token);
        env.storage()
            .instance()
            .set(&DataKey::VcRegistry, &vc_registry);
        env.storage()
            .instance()
            .set(&DataKey::Owners(owners.clone()), &owners);
        env.storage()
            .instance()
            .set(&DataKey::Threshold, &threshold);
        env.storage().instance().extend_ttl(TTL_THRESHOLD, TTL_BUMP);
    }

    fn check_compliance(env: &Env, institution: Address) {
        let registry_addr: Address = env
            .storage()
            .instance()
            .get(&DataKey::VcRegistry)
            .expect("vc registry not set");
        let is_valid: bool = env.invoke_contract(
            &registry_addr,
            &soroban_sdk::Symbol::new(env, "has_valid_vc"),
            soroban_sdk::vec![env, institution.clone().into_val(env)],
        );
        if !is_valid {
            panic!("compliance failed: institutional access requires specialized VC");
        }
    }

    pub fn whitelist_institution(env: Env, admin: Address, institution: Address) {
        let stored_admin: Address = env
            .storage()
            .instance()
            .get(&DataKey::Admin)
            .expect("not initialized");
        admin.require_auth();
        if admin != stored_admin {
            panic!("unauthorized: caller is not admin");
        }
        // Além da whitelist manual, exigimos a VC ativa
        Self::check_compliance(&env, institution.clone());
        env.storage()
            .instance()
            .set(&DataKey::Whitelisted(institution), &true);
        env.storage().instance().extend_ttl(TTL_THRESHOLD, TTL_BUMP);
    }

    pub fn deposit(env: Env, institution: Address, amount: i128) {
        if amount <= 0 {
            panic!("amount must be positive");
        }
        institution.require_auth();
        Self::check_compliance(&env, institution.clone());

        if !env
            .storage()
            .instance()
            .get::<_, bool>(&DataKey::Whitelisted(institution.clone()))
            .unwrap_or(false)
        {
            panic!("not whitelisted");
        }

        let token_addr: Address = env.storage().instance().get(&DataKey::VaultToken).unwrap();
        let client = token::Client::new(&env, &token_addr);
        client.transfer(&institution, env.current_contract_address(), &amount);

        let bal_key = DataKey::Balance(institution.clone());
        let bal: i128 = env.storage().persistent().get(&bal_key).unwrap_or(0);
        let new_bal = bal.checked_add(amount).expect("balance overflow");
        env.storage().persistent().set(&bal_key, &new_bal);
        env.storage()
            .persistent()
            .extend_ttl(&bal_key, TTL_THRESHOLD, TTL_BUMP);
        env.storage().instance().extend_ttl(TTL_THRESHOLD, TTL_BUMP);

        env.events().publish_event(&DepositEvent {
            institution,
            amount,
        });
    }

    pub fn withdraw(env: Env, institution: Address, amount: i128) {
        if amount <= 0 {
            panic!("amount must be positive");
        }
        // MPC/Multisig Logic: Em produção, exigiria assinaturas de múltiplos owners
        institution.require_auth();
        Self::check_compliance(&env, institution.clone());

        let bal_key = DataKey::Balance(institution.clone());
        let bal: i128 = env.storage().persistent().get(&bal_key).unwrap_or(0);
        if bal < amount {
            panic!("insufficient funds");
        }

        let new_bal = bal.checked_sub(amount).expect("balance underflow");
        env.storage().persistent().set(&bal_key, &new_bal);
        env.storage()
            .persistent()
            .extend_ttl(&bal_key, TTL_THRESHOLD, TTL_BUMP);
        env.storage().instance().extend_ttl(TTL_THRESHOLD, TTL_BUMP);

        let token_addr: Address = env.storage().instance().get(&DataKey::VaultToken).unwrap();
        let client = token::Client::new(&env, &token_addr);
        client.transfer(&env.current_contract_address(), &institution, &amount);

        env.events().publish_event(&WithdrawEvent {
            institution,
            amount,
        });
    }
}

#[cfg(test)]
mod security_tests {
    use super::*;
    use soroban_sdk::{testutils::Address as _, vec as soroban_vec, Env};

    #[test]
    #[should_panic(expected = "unauthorized: caller is not admin")]
    fn test_non_admin_cannot_whitelist() {
        let env = Env::default();
        env.mock_all_auths();
        let admin = Address::generate(&env);
        let attacker = Address::generate(&env);
        let token = Address::generate(&env);
        let vc = Address::generate(&env);
        let owners = soroban_vec![&env, admin.clone()];

        let id = env.register(InstitutionalVault, ());
        let client = InstitutionalVaultClient::new(&env, &id);
        client.initialize(&admin, &token, &vc, &owners, &1);
        client.whitelist_institution(&attacker, &attacker);
    }

    #[test]
    #[should_panic(expected = "amount must be positive")]
    fn test_deposit_rejects_negative_amount() {
        let env = Env::default();
        env.mock_all_auths();
        let admin = Address::generate(&env);
        let token = Address::generate(&env);
        let vc = Address::generate(&env);
        let owners = soroban_vec![&env, admin.clone()];

        let id = env.register(InstitutionalVault, ());
        let client = InstitutionalVaultClient::new(&env, &id);
        client.initialize(&admin, &token, &vc, &owners, &1);
        client.deposit(&admin, &-50);
    }

    #[test]
    #[should_panic(expected = "amount must be positive")]
    fn test_withdraw_rejects_zero_amount() {
        let env = Env::default();
        env.mock_all_auths();
        let admin = Address::generate(&env);
        let token = Address::generate(&env);
        let vc = Address::generate(&env);
        let owners = soroban_vec![&env, admin.clone()];

        let id = env.register(InstitutionalVault, ());
        let client = InstitutionalVaultClient::new(&env, &id);
        client.initialize(&admin, &token, &vc, &owners, &1);
        client.withdraw(&admin, &0);
    }
}
