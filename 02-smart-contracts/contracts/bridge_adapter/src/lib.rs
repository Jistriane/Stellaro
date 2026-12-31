#![no_std]
use soroban_sdk::{
    contract, contractevent, contractimpl, contracttype, symbol_short, Address, Env, String, Symbol,
};

const TTL_THRESHOLD: u32 = 17_280;
const TTL_BUMP: u32 = 518_400;

#[contracttype]
#[derive(Clone, Debug, Eq, PartialEq)]
pub enum DataKey {
    Admin,
    BridgeFee,
    MessageStatus(String), // Status of a cross-chain message hash
}

#[contractevent]
pub struct BridgeIn {
    pub msg_hash: String,
    pub payload: String,
}

#[contractevent]
pub struct BridgeOut {
    pub user: Address,
    pub target_chain: Symbol,
    pub target_address: String,
    pub amount: i128,
}

#[contract]
pub struct BridgeAdapter;

#[contractimpl]
impl BridgeAdapter {
    pub fn initialize(env: Env, admin: Address, fee: i128) {
        if env.storage().instance().has(&DataKey::Admin) {
            panic!("Already initialized");
        }
        if fee < 0 {
            panic!("Invalid fee");
        }
        admin.require_auth();
        env.storage().instance().set(&DataKey::Admin, &admin);
        env.storage().instance().set(&DataKey::BridgeFee, &fee);
        env.storage().instance().extend_ttl(TTL_THRESHOLD, TTL_BUMP);
    }

    /// Executed by a trusted Relayer/Oracle (authorized admin in Testnet MVP) to deliver a cross-chain message
    pub fn deliver_message(env: Env, relayer: Address, msg_hash: String, payload: String) {
        relayer.require_auth();

        let admin: Address = env
            .storage()
            .instance()
            .get(&DataKey::Admin)
            .expect("Not initialized");
        if relayer != admin {
            panic!("Unauthorized relayer");
        }

        let status_key = DataKey::MessageStatus(msg_hash.clone());
        if env.storage().persistent().has(&status_key) {
            panic!("Message already delivered");
        }

        env.storage()
            .persistent()
            .set(&status_key, &symbol_short!("DELIVRED"));
        env.storage()
            .persistent()
            .extend_ttl(&status_key, TTL_THRESHOLD, TTL_BUMP);
        env.storage().instance().extend_ttl(TTL_THRESHOLD, TTL_BUMP);

        // Emit event for the frontend/backend to react
        env.events().publish_event(&BridgeIn { msg_hash, payload });
    }

    /// User intent to send funds/data to another chain
    pub fn send_intent(
        env: Env,
        user: Address,
        target_chain: Symbol,
        target_address: String,
        amount: i128,
    ) {
        if amount <= 0 {
            panic!("Amount must be positive");
        }
        user.require_auth();

        let _fee: i128 = env
            .storage()
            .instance()
            .get(&DataKey::BridgeFee)
            .expect("Not initialized");
        env.storage().instance().extend_ttl(TTL_THRESHOLD, TTL_BUMP);

        env.events().publish_event(&BridgeOut {
            user,
            target_chain,
            target_address,
            amount,
        });
    }

    pub fn set_fee(env: Env, admin: Address, new_fee: i128) {
        if new_fee < 0 {
            panic!("Invalid fee");
        }
        admin.require_auth();
        let current_admin: Address = env
            .storage()
            .instance()
            .get(&DataKey::Admin)
            .expect("Not initialized");
        if admin != current_admin {
            panic!("Unauthorized");
        }
        env.storage().instance().set(&DataKey::BridgeFee, &new_fee);
        env.storage().instance().extend_ttl(TTL_THRESHOLD, TTL_BUMP);
    }
}

#[cfg(test)]
mod security_tests {
    use super::*;
    use soroban_sdk::{testutils::Address as _, Env, String};

    #[test]
    #[should_panic(expected = "Unauthorized relayer")]
    fn test_unauthorized_relayer_rejected() {
        let env = Env::default();
        env.mock_all_auths();
        let admin = Address::generate(&env);
        let attacker = Address::generate(&env);

        let id = env.register(BridgeAdapter, ());
        let client = BridgeAdapterClient::new(&env, &id);
        client.initialize(&admin, &10);
        client.deliver_message(
            &attacker,
            &String::from_str(&env, "hash1"),
            &String::from_str(&env, "payload"),
        );
    }

    #[test]
    #[should_panic(expected = "Message already delivered")]
    fn test_replay_message_rejected() {
        let env = Env::default();
        env.mock_all_auths();
        let admin = Address::generate(&env);

        let id = env.register(BridgeAdapter, ());
        let client = BridgeAdapterClient::new(&env, &id);
        client.initialize(&admin, &10);
        client.deliver_message(
            &admin,
            &String::from_str(&env, "hash1"),
            &String::from_str(&env, "payload"),
        );
        client.deliver_message(
            &admin,
            &String::from_str(&env, "hash1"),
            &String::from_str(&env, "payload"),
        );
    }

    #[test]
    #[should_panic(expected = "Already initialized")]
    fn test_initialize_rejects_double_init() {
        let env = Env::default();
        env.mock_all_auths();
        let admin = Address::generate(&env);

        let id = env.register(BridgeAdapter, ());
        let client = BridgeAdapterClient::new(&env, &id);
        client.initialize(&admin, &10);
        client.initialize(&admin, &10);
    }
}
