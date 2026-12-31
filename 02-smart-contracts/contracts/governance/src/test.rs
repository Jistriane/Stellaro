use super::*;
#[cfg(not(target_arch = "wasm32"))]
use soroban_sdk::testutils::Address as _;
use soroban_sdk::{Address, Env};

fn get_admin(env: &Env, id: &Address) -> Address {
    let args = soroban_sdk::Vec::<soroban_sdk::Val>::new(env);
    env.invoke_contract::<Address>(id, &symbol_short!("get_admin"), args)
}

#[test]
#[should_panic(expected = "Auth")]
fn test_initialize_requires_admin_auth() {
    let env = Env::default();
    let admin = Address::generate(&env);

    let id = env.register(Governance, ());
    let admin_val = admin.into_val(&env);
    env.invoke_contract::<()>(
        &id,
        &symbol_short!("init"),
        soroban_sdk::vec![&env, admin_val],
    );
}

#[test]
#[should_panic(expected = "already_init")]
fn test_initialize_rejects_double_init() {
    let env = Env::default();
    env.mock_all_auths();
    let admin = Address::generate(&env);

    let id = env.register(Governance, ());
    let admin_val = admin.into_val(&env);
    env.invoke_contract::<()>(
        &id,
        &symbol_short!("init"),
        soroban_sdk::vec![&env, admin_val],
    );
    env.invoke_contract::<()>(
        &id,
        &symbol_short!("init"),
        soroban_sdk::vec![&env, admin_val],
    );
}

#[test]
fn test_initialize_happy_path() {
    let env = Env::default();
    env.mock_all_auths();
    let admin = Address::generate(&env);

    let id = env.register(Governance, ());
    let admin_val = admin.into_val(&env);
    env.invoke_contract::<()>(
        &id,
        &symbol_short!("init"),
        soroban_sdk::vec![&env, admin_val],
    );

    let stored = get_admin(&env, &id);
    assert_eq!(stored, admin);
}

#[test]
fn test_set_admin_happy_path() {
    let env = Env::default();
    env.mock_all_auths();
    let admin = Address::generate(&env);
    let new_admin = Address::generate(&env);

    let id = env.register(Governance, ());
    let admin_val = admin.into_val(&env);
    env.invoke_contract::<()>(
        &id,
        &symbol_short!("init"),
        soroban_sdk::vec![&env, admin_val],
    );

    let new_admin_val = new_admin.into_val(&env);
    env.invoke_contract::<()>(
        &id,
        &symbol_short!("set_admin"),
        soroban_sdk::vec![&env, new_admin_val],
    );

    let stored = get_admin(&env, &id);
    assert_eq!(stored, new_admin);
}
