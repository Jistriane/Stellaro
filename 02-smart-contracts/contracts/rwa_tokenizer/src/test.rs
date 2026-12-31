use super::*;
use soroban_sdk::{testutils::Address as _, Address, Env};

#[test]
fn test_initialization() {
    let env = Env::default();
    env.mock_all_auths();
    let admin = Address::generate(&env);
    let vc_registry = Address::generate(&env);

    let contract_id = env.register(RwaTokenizer, ());
    let client = RwaTokenizerClient::new(&env, &contract_id);

    client.initialize(&admin, &vc_registry);
    assert_eq!(client.total_supply(), 0);
}

#[test]
#[should_panic(expected = "already initialized")]
fn test_double_initialization() {
    let env = Env::default();
    env.mock_all_auths();
    let admin = Address::generate(&env);
    let vc_registry = Address::generate(&env);

    let contract_id = env.register(RwaTokenizer, ());
    let client = RwaTokenizerClient::new(&env, &contract_id);

    client.initialize(&admin, &vc_registry);
    client.initialize(&admin, &vc_registry);
}

#[test]
#[should_panic(expected = "amount must be positive")]
fn test_mint_rejects_non_positive_amount() {
    let env = Env::default();
    env.mock_all_auths();
    let admin = Address::generate(&env);
    let user = Address::generate(&env);
    let vc_registry = Address::generate(&env);

    let contract_id = env.register(RwaTokenizer, ());
    let client = RwaTokenizerClient::new(&env, &contract_id);

    client.initialize(&admin, &vc_registry);
    client.mint(&admin, &user, &-100);
}

#[test]
#[should_panic(expected = "amount must be positive")]
fn test_burn_rejects_non_positive_amount() {
    let env = Env::default();
    env.mock_all_auths();
    let admin = Address::generate(&env);
    let user = Address::generate(&env);
    let vc_registry = Address::generate(&env);

    let contract_id = env.register(RwaTokenizer, ());
    let client = RwaTokenizerClient::new(&env, &contract_id);

    client.initialize(&admin, &vc_registry);
    client.burn(&user, &0);
}
