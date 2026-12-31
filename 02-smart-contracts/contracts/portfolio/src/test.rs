use super::*;
#[cfg(not(target_arch = "wasm32"))]
use soroban_sdk::testutils::Address as _;
use soroban_sdk::{symbol_short, vec, Address, BytesN, Env, IntoVal, Symbol, Val};

fn get_allocation(env: &Env, id: &Address, asset: &BytesN<32>) -> u32 {
    let mut args = soroban_sdk::Vec::<Val>::new(env);
    args.push_back(asset.into_val(env));
    env.invoke_contract::<u32>(id, &Symbol::new(env, "get_allocation"), args)
}

fn get_limit(env: &Env, id: &Address, asset: &BytesN<32>) -> u32 {
    let mut args = soroban_sdk::Vec::<Val>::new(env);
    args.push_back(asset.into_val(env));
    env.invoke_contract::<u32>(id, &symbol_short!("get_limit"), args)
}

#[test]
#[should_panic(expected = "Auth")]
fn test_initialize_requires_admin_auth() {
    let env = Env::default();
    let admin = Address::generate(&env);

    let id = env.register(PortfolioContract, ());
    let args = vec![&env, admin.into_val(&env)];
    env.invoke_contract::<()>(&id, &symbol_short!("init"), args);
}

#[test]
#[should_panic(expected = "already initialized")]
fn test_initialize_rejects_double_init() {
    let env = Env::default();
    env.mock_all_auths();
    let admin = Address::generate(&env);

    let id = env.register(PortfolioContract, ());
    let args = vec![&env, admin.into_val(&env)];
    env.invoke_contract::<()>(&id, &symbol_short!("init"), args.clone());
    env.invoke_contract::<()>(&id, &symbol_short!("init"), args);
}

#[test]
fn test_initialize_happy_path() {
    let env = Env::default();
    env.mock_all_auths();
    let admin = Address::generate(&env);

    let id = env.register(PortfolioContract, ());
    let args = vec![&env, admin.into_val(&env)];
    env.invoke_contract::<()>(&id, &symbol_short!("init"), args);

    let asset = BytesN::from_array(&env, &[1; 32]);
    let alloc = get_allocation(&env, &id, &asset);
    assert_eq!(alloc, 0);
}

#[test]
fn test_set_allocation_happy_path() {
    let env = Env::default();
    env.mock_all_auths();
    let admin = Address::generate(&env);

    let id = env.register(PortfolioContract, ());
    let args = vec![&env, admin.into_val(&env)];
    env.invoke_contract::<()>(&id, &symbol_short!("init"), args);

    let asset = BytesN::from_array(&env, &[2; 32]);
    let mut args = soroban_sdk::Vec::<Val>::new(&env);
    args.push_back(asset.into_val(&env));
    args.push_back(500u32.into_val(&env));
    env.invoke_contract::<()>(&id, &Symbol::new(&env, "set_allocation"), args);

    let alloc = get_allocation(&env, &id, &asset);
    assert_eq!(alloc, 500);
}

#[test]
#[should_panic(expected = "InvalidAction")]
fn test_set_allocation_rejects_invalid_bps() {
    let env = Env::default();
    env.mock_all_auths();
    let admin = Address::generate(&env);

    let id = env.register(PortfolioContract, ());
    let args = vec![&env, admin.into_val(&env)];
    env.invoke_contract::<()>(&id, &symbol_short!("init"), args);

    let asset = BytesN::from_array(&env, &[3; 32]);
    let mut args = soroban_sdk::Vec::<Val>::new(&env);
    args.push_back(asset.into_val(&env));
    args.push_back(20000u32.into_val(&env));
    env.invoke_contract::<()>(&id, &Symbol::new(&env, "set_allocation"), args);
}

#[test]
fn test_set_limit_happy_path() {
    let env = Env::default();
    env.mock_all_auths();
    let admin = Address::generate(&env);

    let id = env.register(PortfolioContract, ());
    let args = vec![&env, admin.into_val(&env)];
    env.invoke_contract::<()>(&id, &symbol_short!("init"), args);

    let asset = BytesN::from_array(&env, &[4; 32]);
    let mut args = soroban_sdk::Vec::<Val>::new(&env);
    args.push_back(asset.into_val(&env));
    args.push_back(1000u32.into_val(&env));
    env.invoke_contract::<()>(&id, &symbol_short!("set_limit"), args);

    let lim = get_limit(&env, &id, &asset);
    assert_eq!(lim, 1000);
}

#[test]
#[should_panic(expected = "InvalidAction")]
fn test_set_limit_rejects_invalid_bps() {
    let env = Env::default();
    env.mock_all_auths();
    let admin = Address::generate(&env);

    let id = env.register(PortfolioContract, ());
    let args = vec![&env, admin.into_val(&env)];
    env.invoke_contract::<()>(&id, &symbol_short!("init"), args);

    let asset = BytesN::from_array(&env, &[5; 32]);
    let mut args = soroban_sdk::Vec::<Val>::new(&env);
    args.push_back(asset.into_val(&env));
    args.push_back(20000u32.into_val(&env));
    env.invoke_contract::<()>(&id, &symbol_short!("set_limit"), args);
}
