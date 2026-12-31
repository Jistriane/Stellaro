use super::*;
#[cfg(not(target_arch = "wasm32"))]
use soroban_sdk::testutils::Address as _;
use soroban_sdk::{vec, Address, Env};

fn setup(
    env: &Env,
) -> (
    MultisigAdapterClient<'_>,
    Address,
    Address,
    Vec<Address>,
    u32,
) {
    env.mock_all_auths();
    let admin = Address::generate(env);
    let owner1 = Address::generate(env);
    let owner2 = Address::generate(env);
    let owners = vec![&env, admin.clone(), owner1.clone(), owner2.clone()];
    let threshold: u32 = 2;

    let id = env.register(MultisigAdapter, ());
    let client = MultisigAdapterClient::new(env, &id);
    client.initialize(&owners, &threshold);

    (client, admin, owner1, owners, threshold)
}

#[test]
#[should_panic(expected = "Auth")]
fn test_initialize_requires_admin_auth() {
    let env = Env::default();
    let owner1 = Address::generate(&env);
    let owner2 = Address::generate(&env);
    let owners = vec![&env, owner1.clone(), owner2.clone()];

    let id = env.register(MultisigAdapter, ());
    let client = MultisigAdapterClient::new(&env, &id);
    client.initialize(&owners, &2);
}

#[test]
#[should_panic(expected = "already initialized")]
fn test_initialize_rejects_double_init() {
    let env = Env::default();
    env.mock_all_auths();
    let owner1 = Address::generate(&env);
    let owner2 = Address::generate(&env);
    let owners = vec![&env, owner1.clone(), owner2.clone()];

    let id = env.register(MultisigAdapter, ());
    let client = MultisigAdapterClient::new(&env, &id);
    client.initialize(&owners, &2);
    client.initialize(&owners, &2);
}

#[test]
fn test_submit_transaction_happy_path() {
    let env = Env::default();
    let (client, admin, _owner1, _owners, _threshold) = setup(&env);

    let target = Address::generate(&env);
    let function = soroban_sdk::Symbol::new(&env, "mint");
    let args: Vec<soroban_sdk::Val> = vec![&env];

    let tx_id = client.submit_transaction(&admin, &target, &function, &args);

    assert_eq!(tx_id, 1);
}

#[test]
fn test_confirm_transaction_happy_path() {
    let env = Env::default();
    let (client, admin, _owner1, _owners, _threshold) = setup(&env);

    let target = Address::generate(&env);
    let function = soroban_sdk::Symbol::new(&env, "mint");
    let args: Vec<soroban_sdk::Val> = vec![&env];
    let tx_id = client.submit_transaction(&admin, &target, &function, &args);

    env.mock_all_auths();
    client.confirm_transaction(&admin, &tx_id);
}

#[test]
#[should_panic(expected = "already confirmed")]
fn test_confirm_transaction_rejects_double_confirm() {
    let env = Env::default();
    let (client, admin, _owner1, _owners, _threshold) = setup(&env);

    let target = Address::generate(&env);
    let function = soroban_sdk::Symbol::new(&env, "mint");
    let args: Vec<soroban_sdk::Val> = vec![&env];
    let tx_id = client.submit_transaction(&admin, &target, &function, &args);

    env.mock_all_auths();
    client.confirm_transaction(&admin, &tx_id);
    client.confirm_transaction(&admin, &tx_id);
}

#[test]
fn test_propose_ownership_transfer_happy_path() {
    let env = Env::default();
    let (client, admin, _owner1, _owners, _threshold) = setup(&env);

    let target_contract = Address::generate(&env);
    let new_owner = Address::generate(&env);

    let tx_id = client.propose_ownership_transfer(&admin, &target_contract, &new_owner);

    assert_eq!(tx_id, 1);
}
