use super::*;
#[cfg(not(target_arch = "wasm32"))]
use soroban_sdk::testutils::Address as _;
use soroban_sdk::{Address, BytesN, Env};
use vc_registry::{VcRegistry, VcRegistryClient};

fn setup(
    env: &Env,
) -> (
    RwaMarketplaceClient<'_>,
    VcRegistryClient<'_>,
    Address,
    Address,
    Address,
    Address,
) {
    env.mock_all_auths();
    let admin = Address::generate(env);
    let issuer = Address::generate(env);
    let seller = Address::generate(env);

    let vc_id = env.register(VcRegistry, ());
    let vc_client = VcRegistryClient::new(env, &vc_id);
    vc_client.initialize(&admin);
    vc_client.add_issuer(&issuer);

    let vc_hash = BytesN::from_array(env, &[1; 32]);
    vc_client.register_user_vc(&issuer, &seller, &vc_hash);

    let id = env.register(RwaMarketplace, ());
    let client = RwaMarketplaceClient::new(env, &id);
    client.initialize(&admin, &vc_id);

    (client, vc_client, admin, issuer, seller, vc_id)
}

#[test]
#[should_panic(expected = "Auth")]
fn test_initialize_requires_admin_auth() {
    let env = Env::default();
    let admin = Address::generate(&env);
    let vc_registry = Address::generate(&env);

    let id = env.register(RwaMarketplace, ());
    let client = RwaMarketplaceClient::new(&env, &id);
    client.initialize(&admin, &vc_registry);
}

#[test]
#[should_panic(expected = "already initialized")]
fn test_initialize_rejects_double_init() {
    let env = Env::default();
    env.mock_all_auths();
    let admin = Address::generate(&env);
    let vc_registry = env
        .register_stellar_asset_contract_v2(admin.clone())
        .address();

    let id = env.register(RwaMarketplace, ());
    let client = RwaMarketplaceClient::new(&env, &id);
    client.initialize(&admin, &vc_registry);
    client.initialize(&admin, &vc_registry);
}

#[test]
fn test_start_auction_happy_path() {
    let env = Env::default();
    let (client, _vc_client, _admin, _issuer, seller, _vc_id) = setup(&env);

    let asset = Address::generate(&env);
    let auction_id = client.start_auction(&seller, &asset, &1000, &100, &1000);

    assert_eq!(auction_id, 1);
    assert_eq!(client.auction_count(), 1);

    let auction = client.get_auction(&auction_id);
    assert_eq!(auction.id, 1);
    assert_eq!(auction.seller, seller);
    assert_eq!(auction.asset, asset);
    assert_eq!(auction.amount, 1000);
    assert_eq!(auction.min_bid, 100);
    assert_eq!(auction.status, 0);
}

#[test]
#[should_panic(expected = "min bid must be positive")]
fn test_start_auction_rejects_zero_min_bid() {
    let env = Env::default();
    let (client, _vc_client, _admin, _issuer, seller, _vc_id) = setup(&env);

    let asset = Address::generate(&env);
    client.start_auction(&seller, &asset, &1000, &0, &1000);
}

#[test]
fn test_place_bid_happy_path() {
    let env = Env::default();
    let (client, vc_client, _admin, issuer, seller, _vc_id) = setup(&env);
    let bidder = Address::generate(&env);

    let vc_hash = BytesN::from_array(&env, &[2; 32]);
    vc_client.register_user_vc(&issuer, &bidder, &vc_hash);

    let asset = Address::generate(&env);
    let auction_id = client.start_auction(&seller, &asset, &1000, &100, &1000);

    client.place_bid(&bidder, &auction_id, &500);

    let auction = client.get_auction(&auction_id);
    assert_eq!(auction.highest_bid, 500);
    assert_eq!(auction.highest_bidder, bidder);
}

#[test]
#[should_panic(expected = "bid too low")]
fn test_place_bid_rejects_too_low() {
    let env = Env::default();
    let (client, vc_client, _admin, issuer, seller, _vc_id) = setup(&env);
    let bidder = Address::generate(&env);

    let vc_hash = BytesN::from_array(&env, &[3; 32]);
    vc_client.register_user_vc(&issuer, &bidder, &vc_hash);

    let asset = Address::generate(&env);
    let auction_id = client.start_auction(&seller, &asset, &1000, &100, &1000);

    client.place_bid(&bidder, &auction_id, &50);
}

#[test]
#[should_panic(expected = "auction not ended")]
fn test_conclude_auction_rejects_not_ended() {
    let env = Env::default();
    let (client, _vc_client, _admin, _issuer, seller, _vc_id) = setup(&env);

    let asset = Address::generate(&env);
    let auction_id = client.start_auction(&seller, &asset, &1000, &100, &100000);

    client.conclude_auction(&auction_id);
}
