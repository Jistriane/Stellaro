use super::*;
#[cfg(not(target_arch = "wasm32"))]
use soroban_sdk::testutils::Address as _;
use soroban_sdk::{symbol_short, vec, Address, Env, IntoVal};

fn is_locked(env: &Env, id: &Address, owner: &Address) -> bool {
    let mut args = soroban_sdk::Vec::<soroban_sdk::Val>::new(env);
    args.push_back(owner.into_val(env));
    env.invoke_contract::<bool>(id, &symbol_short!("is_locked"), args)
}

#[test]
#[should_panic(expected = "Auth")]
fn test_initialize_requires_admin_auth() {
    let env = Env::default();
    let admin = Address::generate(&env);

    let id = env.register(RiskLockContract, ());
    let args = vec![&env, admin.into_val(&env)];
    env.invoke_contract::<()>(&id, &symbol_short!("init"), args);
}

#[test]
#[should_panic(expected = "already initialized")]
fn test_initialize_rejects_double_init() {
    let env = Env::default();
    env.mock_all_auths();
    let admin = Address::generate(&env);

    let id = env.register(RiskLockContract, ());
    let args = vec![&env, admin.into_val(&env)];
    env.invoke_contract::<()>(&id, &symbol_short!("init"), args.clone());
    env.invoke_contract::<()>(&id, &symbol_short!("init"), args);
}

#[test]
fn test_initialize_happy_path() {
    let env = Env::default();
    env.mock_all_auths();
    let admin = Address::generate(&env);

    let id = env.register(RiskLockContract, ());
    let args = vec![&env, admin.into_val(&env)];
    env.invoke_contract::<()>(&id, &symbol_short!("init"), args);

    let owner = Address::generate(&env);
    assert!(!is_locked(&env, &id, &owner));
}

#[test]
fn test_lock_happy_path() {
    let env = Env::default();
    env.mock_all_auths();
    let admin = Address::generate(&env);
    let owner = Address::generate(&env);

    let id = env.register(RiskLockContract, ());
    let admin_val = admin.into_val(&env);
    env.invoke_contract::<()>(&id, &symbol_short!("init"), vec![&env, admin_val]);

    let args = vec![&env, admin.into_val(&env), owner.into_val(&env)];
    env.invoke_contract::<()>(&id, &symbol_short!("lock"), args);

    assert!(is_locked(&env, &id, &owner));
}

#[test]
fn test_unlock_happy_path() {
    let env = Env::default();
    env.mock_all_auths();
    let admin = Address::generate(&env);
    let owner = Address::generate(&env);

    let id = env.register(RiskLockContract, ());
    let admin_val = admin.into_val(&env);
    env.invoke_contract::<()>(&id, &symbol_short!("init"), vec![&env, admin_val]);

    env.invoke_contract::<()>(
        &id,
        &symbol_short!("lock"),
        vec![&env, admin.into_val(&env), owner.into_val(&env)],
    );
    env.invoke_contract::<()>(
        &id,
        &symbol_short!("unlock"),
        vec![&env, admin.into_val(&env), owner.into_val(&env)],
    );

    assert!(!is_locked(&env, &id, &owner));
}

#[test]
#[should_panic(expected = "not admin")]
fn test_lock_rejects_non_admin() {
    let env = Env::default();
    env.mock_all_auths();
    let admin = Address::generate(&env);
    let caller = Address::generate(&env);
    let owner = Address::generate(&env);

    let id = env.register(RiskLockContract, ());
    let admin_val = admin.into_val(&env);
    env.invoke_contract::<()>(&id, &symbol_short!("init"), vec![&env, admin_val]);

    env.invoke_contract::<()>(
        &id,
        &symbol_short!("lock"),
        vec![&env, caller.into_val(&env), owner.into_val(&env)],
    );
}
