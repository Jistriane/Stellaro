use super::*;
use soroban_sdk::{testutils::Address as _, Address, Env};

#[test]
fn test_initialization() {
    let env = Env::default();
    env.mock_all_auths();
    let admin = Address::generate(&env);
    let issuer = Address::generate(&env);

    let vc_registry_id = env.register(vc_registry::VcRegistry, ());
    let vc_registry = vc_registry::VcRegistryClient::new(&env, &vc_registry_id);
    vc_registry.initialize(&admin);
    vc_registry.add_issuer(&issuer);

    let contract_id = env.register(RecurringPayments, ());
    let client = RecurringPaymentsClient::new(&env, &contract_id);

    client.initialize(&admin, &vc_registry_id);
}

#[test]
#[should_panic(expected = "already initialized")]
fn test_double_initialization() {
    let env = Env::default();
    env.mock_all_auths();
    let admin = Address::generate(&env);
    let issuer = Address::generate(&env);

    let vc_registry_id = env.register(vc_registry::VcRegistry, ());
    let vc_registry = vc_registry::VcRegistryClient::new(&env, &vc_registry_id);
    vc_registry.initialize(&admin);
    vc_registry.add_issuer(&issuer);

    let contract_id = env.register(RecurringPayments, ());
    let client = RecurringPaymentsClient::new(&env, &contract_id);

    client.initialize(&admin, &vc_registry_id);
    client.initialize(&admin, &vc_registry_id);
}

#[test]
#[should_panic(expected = "Auth")]
fn test_initialize_requires_admin_auth() {
    let env = Env::default();
    let admin = Address::generate(&env);
    let issuer = Address::generate(&env);

    let vc_registry_id = env.register(vc_registry::VcRegistry, ());
    let vc_registry = vc_registry::VcRegistryClient::new(&env, &vc_registry_id);
    vc_registry.initialize(&admin);
    vc_registry.add_issuer(&issuer);

    let contract_id = env.register(RecurringPayments, ());
    let client = RecurringPaymentsClient::new(&env, &contract_id);

    client.initialize(&admin, &vc_registry_id);
}

#[test]
fn test_authorize_happy_path() {
    let env = Env::default();
    env.mock_all_auths();
    let admin = Address::generate(&env);
    let issuer = Address::generate(&env);
    let user = Address::generate(&env);
    let merchant = Address::generate(&env);
    let token = Address::generate(&env);

    let vc_registry_id = env.register(vc_registry::VcRegistry, ());
    let vc_registry = vc_registry::VcRegistryClient::new(&env, &vc_registry_id);
    vc_registry.initialize(&admin);
    vc_registry.add_issuer(&issuer);

    let contract_id = env.register(RecurringPayments, ());
    let client = RecurringPaymentsClient::new(&env, &contract_id);
    client.initialize(&admin, &vc_registry_id);

    // User and merchant both need valid VC for authorize + withdraw
    let vc_hash = soroban_sdk::BytesN::from_array(&env, &[1; 32]);
    vc_registry.register_user_vc(&issuer, &user, &vc_hash);
    vc_registry.register_user_vc(&issuer, &merchant, &vc_hash);

    client.authorize(&user, &merchant, &token, &100, &10);

    let sub = client.get_subscription(&user, &merchant);
    assert!(sub.active);
    assert_eq!(sub.amount, 100);
    assert_eq!(sub.frequency_ledgers, 10);
}

#[test]
fn test_cancel_happy_path() {
    let env = Env::default();
    env.mock_all_auths();
    let admin = Address::generate(&env);
    let issuer = Address::generate(&env);
    let user = Address::generate(&env);
    let merchant = Address::generate(&env);
    let token = Address::generate(&env);

    let vc_registry_id = env.register(vc_registry::VcRegistry, ());
    let vc_registry = vc_registry::VcRegistryClient::new(&env, &vc_registry_id);
    vc_registry.initialize(&admin);
    vc_registry.add_issuer(&issuer);

    let contract_id = env.register(RecurringPayments, ());
    let client = RecurringPaymentsClient::new(&env, &contract_id);
    client.initialize(&admin, &vc_registry_id);

    let vc_hash = soroban_sdk::BytesN::from_array(&env, &[1; 32]);
    vc_registry.register_user_vc(&issuer, &user, &vc_hash);
    vc_registry.register_user_vc(&issuer, &merchant, &vc_hash);

    client.authorize(&user, &merchant, &token, &100, &10);
    client.cancel(&user, &merchant);

    let sub = client.get_subscription(&user, &merchant);
    assert!(!sub.active);
}
