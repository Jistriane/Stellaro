import * as StellarSdk from '@stellar/stellar-sdk';
import * as SecureStore from 'expo-secure-store';
import * as LocalAuthentication from 'expo-local-authentication';
import { Platform } from 'react-native';

const WEB_PASSKEY_ERROR =
  'No navegador, use uma Passkey Wallet. O armazenamento seguro da carteira está disponível apenas em iOS/Android nativo.';

export class StellarWallet {
  private static readonly SEED_KEY = 'stellaro_wallet_seed';

  private static assertNativeSecureStore(): void {
    if (Platform.OS === 'web') {
      throw new Error(WEB_PASSKEY_ERROR);
    }
  }

  private static async getSeed(): Promise<string | null> {
    this.assertNativeSecureStore();
    return SecureStore.getItemAsync(this.SEED_KEY);
  }

  private static async setSeed(seed: string): Promise<void> {
    this.assertNativeSecureStore();
    await SecureStore.setItemAsync(this.SEED_KEY, seed, {
      keychainService: 'stellaro_vault',
      keychainAccessible: SecureStore.WHEN_UNLOCKED_THIS_DEVICE_ONLY,
    });
  }

  /**
   * Inicializa ou recupera a carteira do armazenamento seguro nativo.
   * No modo web a seed nunca é persistida em localStorage: o navegador deve
   * usar a Passkey Wallet.
   * RWA Compliance: Garante que a chave nunca saia do enclave seguro sem necessidade.
   */
  static async getOrCreateWallet(): Promise<StellarSdk.Keypair> {
    if (Platform.OS === 'web') {
      throw new Error(WEB_PASSKEY_ERROR);
    }

    try {
      let seed = await this.getSeed();

      if (!seed) {
        const keypair = StellarSdk.Keypair.random();
        seed = keypair.secret();
        await this.setSeed(seed);
      }

      return StellarSdk.Keypair.fromSecret(seed);
    } catch {
      throw new Error('Falha ao acessar o armazenamento seguro da carteira.');
    }
  }

  static async getSecretSeed(): Promise<string> {
    if (Platform.OS === 'web') {
      throw new Error(WEB_PASSKEY_ERROR);
    }

    const auth = await LocalAuthentication.authenticateAsync({
      promptMessage: 'Autentique para acessar a chave secreta da carteira.',
    });
    if (!auth.success) {
      throw new Error(
        'Autenticação biométrica necessária para acessar a chave secreta.'
      );
    }
    const seed = await this.getSeed();
    if (!seed) {
      const kp = await this.getOrCreateWallet();
      return kp.secret();
    }
    return seed;
  }

  /**
   * Assina uma transação XDR exclusivamente para a Stellar Testnet.
   */
  static async signTransaction(xdr: string, network: 'TESTNET' = 'TESTNET'): Promise<string> {
    if (network !== 'TESTNET') {
      throw new Error('Stellaro opera exclusivamente na Stellar Testnet.');
    }
    const keypair = await this.getOrCreateWallet();
    const passphrase = StellarSdk.Networks.TESTNET;

    // @ts-ignore - Stellar SDK types sometimes mismatch on XDR parsing
    const tx = StellarSdk.TransactionBuilder.fromXDR(xdr, passphrase);
    tx.sign(keypair);

    return tx.toXDR();
  }

  /**
   * Retorna a chave pública da carteira.
   */
  static async getPublicKey(): Promise<string> {
    const keypair = await this.getOrCreateWallet();
    return keypair.publicKey();
  }
}
