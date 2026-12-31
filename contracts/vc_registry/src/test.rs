#![cfg(test)]
use super::*;
#[cfg(not(target_arch = "wasm32"))]
use soroban_sdk::testutils::Address as _;
use soroban_sdk::{Address, BytesN, Env};

fn setup(env: &Env) -> (VcRegistryClient<'_>, Address) {
    env.mock_all_auths();
    let admin = Address::generate(env);
    let contract_id = env.register(VcRegistry, ());
    let client = VcRegistryClient::new(env, &contract_id);
    client.initialize(&admin);
    (client, admin)
}

#[test]
fn test_initialize_and_admin() {
    let env = Env::default();
    let contract_id = env.register(VcRegistry, ());
    let client = VcRegistryClient::new(&env, &contract_id);
    let admin = Address::generate(&env);

    env.mock_all_auths();
    client.initialize(&admin);
}

#[test]
#[should_panic(expected = "already initialized")]
fn test_initialize_rejects_double_init() {
    let env = Env::default();
    let contract_id = env.register(VcRegistry, ());
    let client = VcRegistryClient::new(&env, &contract_id);
    let admin = Address::generate(&env);

    env.mock_all_auths();
    client.initialize(&admin);
    client.initialize(&admin);
}

#[test]
fn test_add_remove_issuer() {
    let env = Env::default();
    let (client, _admin) = setup(&env);
    let issuer = Address::generate(&env);

    assert!(!client.is_issuer(&issuer));
    client.add_issuer(&issuer);
    assert!(client.is_issuer(&issuer));

    client.remove_issuer(&issuer);
    assert!(!client.is_issuer(&issuer));
}

#[test]
fn test_register_and_revoke_vc() {
    let env = Env::default();
    env.mock_all_auths();
    let contract_id = env.register(VcRegistry, ());
    let client = VcRegistryClient::new(&env, &contract_id);

    let admin = Address::generate(&env);
    let issuer = Address::generate(&env);
    let user = Address::generate(&env);
    let vc_hash = BytesN::from_array(&env, &[1; 32]);

    client.initialize(&admin);

    client.add_issuer(&issuer);

    assert!(!client.has_valid_vc(&user));

    client.register_user_vc(&issuer, &user, &vc_hash);

    assert!(client.has_valid_vc(&user));

    client.revoke_vc(&issuer, &vc_hash);

    assert!(!client.has_valid_vc(&user));
}

#[test]
#[should_panic(expected = "not an authorized issuer")]
fn test_register_user_vc_rejects_non_issuer() {
    let env = Env::default();
    env.mock_all_auths();
    let contract_id = env.register(VcRegistry, ());
    let client = VcRegistryClient::new(&env, &contract_id);

    let admin = Address::generate(&env);
    let non_issuer = Address::generate(&env);
    let user = Address::generate(&env);
    let vc_hash = BytesN::from_array(&env, &[1; 32]);

    client.initialize(&admin);

    client.register_user_vc(&non_issuer, &user, &vc_hash);
}

#[test]
#[should_panic(expected = "unauthorized to revoke")]
fn test_revoke_vc_rejects_unauthorized() {
    let env = Env::default();
    env.mock_all_auths();
    let contract_id = env.register(VcRegistry, ());
    let client = VcRegistryClient::new(&env, &contract_id);

    let admin = Address::generate(&env);
    let attacker = Address::generate(&env);
    let vc_hash = BytesN::from_array(&env, &[1; 32]);

    client.initialize(&admin);

    client.revoke_vc(&attacker, &vc_hash);
}
