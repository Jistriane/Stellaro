use super::*;
#[cfg(not(target_arch = "wasm32"))]
use soroban_sdk::testutils::Address as _;
use soroban_sdk::{Address, BytesN, Env};
use token::StellarAssetClient;
use vc_registry::{VcRegistry, VcRegistryClient};

fn setup(
    env: &Env,
) -> (
    InsurancePoolClient<'_>,
    VcRegistryClient<'_>,
    Address,
    Address,
    Address,
    Address,
    Address,
) {
    env.mock_all_auths_allowing_non_root_auth();
    let admin = Address::generate(env);
    let token = env
        .register_stellar_asset_contract_v2(admin.clone())
        .address();

    // Real VcRegistry contract for compliance checks
    let vc_id = env.register(VcRegistry, ());
    let vc_client = VcRegistryClient::new(env, &vc_id);
    vc_client.initialize(&admin);
    vc_client.add_issuer(&admin);

    let compliant_user = Address::generate(env);
    let vc_hash = BytesN::from_array(env, &[1; 32]);
    vc_client.register_user_vc(&admin, &compliant_user, &vc_hash);

    let pool_id = env.register(InsurancePool, ());
    let client = InsurancePoolClient::new(env, &pool_id);
    client.initialize(&admin, &token, &vc_id);

    (
        client,
        vc_client,
        admin,
        token,
        vc_id,
        compliant_user,
        pool_id,
    )
}

fn fund(env: &Env, token: &Address, user: &Address, amount: i128) {
    env.mock_all_auths_allowing_non_root_auth();
    let client = StellarAssetClient::new(env, token);
    client.mint(user, &amount);
}

#[test]
#[should_panic(expected = "Auth")]
fn test_initialize_requires_admin_auth() {
    let env = Env::default();
    let admin = Address::generate(&env);
    let token = Address::generate(&env);
    let vc_registry = Address::generate(&env);

    let id = env.register(InsurancePool, ());
    let client = InsurancePoolClient::new(&env, &id);
    client.initialize(&admin, &token, &vc_registry);
}

#[test]
#[should_panic(expected = "already initialized")]
fn test_initialize_rejects_double_init() {
    let env = Env::default();
    env.mock_all_auths_allowing_non_root_auth();
    let admin = Address::generate(&env);
    let token = env
        .register_stellar_asset_contract_v2(admin.clone())
        .address();
    let vc_registry = env
        .register_stellar_asset_contract_v2(admin.clone())
        .address();

    let id = env.register(InsurancePool, ());
    let client = InsurancePoolClient::new(&env, &id);
    client.initialize(&admin, &token, &vc_registry);
    client.initialize(&admin, &token, &vc_registry);
}

#[test]
fn test_deposit_happy_path() {
    let env = Env::default();
    let (client, _vc_client, admin, token, _vc_registry, compliant_user, _pool_addr) = setup(&env);

    fund(&env, &token, &compliant_user, 5000);

    client.deposit(&compliant_user, &1000);

    assert_eq!(client.get_balance(&compliant_user), 1000);
    let _ = admin;
}

#[test]
#[should_panic(expected = "amount must be positive")]
fn test_deposit_rejects_zero_amount() {
    let env = Env::default();
    let (client, _vc_client, _admin, token, _vc_registry, compliant_user, _pool_addr) = setup(&env);

    fund(&env, &token, &compliant_user, 5000);

    client.deposit(&compliant_user, &0);
}

#[test]
#[should_panic(expected = "compliance failed: insurance services require KYC VC")]
fn test_deposit_rejects_without_valid_vc() {
    let env = Env::default();
    let (client, _vc_client, _admin, token, _vc_registry, _compliant_user, _pool_addr) =
        setup(&env);
    let non_compliant = Address::generate(&env);

    fund(&env, &token, &non_compliant, 5000);

    client.deposit(&non_compliant, &1000);
}

#[test]
fn test_register_policy_happy_path() {
    let env = Env::default();
    let (client, _vc_client, admin, token, _vc_registry, compliant_user, _pool_addr) = setup(&env);

    fund(&env, &token, &compliant_user, 5000);

    let policy_id = client.register_policy(&compliant_user, &1000, &5000, &100);

    assert_eq!(policy_id, 1);
    let _ = admin;
}

#[test]
#[should_panic(expected = "invalid policy amounts")]
fn test_register_policy_rejects_zero_premium() {
    let env = Env::default();
    let (client, _vc_client, _admin, token, _vc_registry, compliant_user, _pool_addr) = setup(&env);

    fund(&env, &token, &compliant_user, 5000);

    client.register_policy(&compliant_user, &0, &5000, &100);
}

#[test]
fn test_payout_happy_path() {
    let env = Env::default();
    let (client, _vc_client, admin, token, _vc_registry, compliant_user, pool_addr) = setup(&env);

    fund(&env, &token, &compliant_user, 5000);
    client.register_policy(&compliant_user, &1000, &5000, &100);

    // Fund the pool contract so it can pay out
    let pool_token = StellarAssetClient::new(&env, &token);
    pool_token.mint(&pool_addr, &10000);

    client.payout(&1);

    let _ = admin;
}
