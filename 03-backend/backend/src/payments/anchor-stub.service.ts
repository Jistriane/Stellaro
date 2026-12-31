import { Injectable, Logger } from '@nestjs/common';
import { randomBytes } from 'crypto';
import { PrismaService } from '../prisma/prisma.service';

export interface DepositResult {
  ok: boolean;
  stltAmount?: string;
  mode: 'stub' | 'live';
  error?: string;
  txId?: string;
}

export interface WithdrawResult {
  ok: boolean;
  brlAmount?: string;
  mode: 'stub' | 'live';
  error?: string;
  transferId?: string;
}

/**
 * Anchor stub para stablecoin STLT-BRL.
 *
 * Simula o fluxo de depósito (BRL → mint STLT) e saque (burn STLT → BRL)
 * em modo stub/testnet, sem qualquer chamada a API paga ou on-chain real.
 * Taxa fixa 1 BRL = 1 STLT.
 */
@Injectable()
export class AnchorStubService {
  private readonly logger = new Logger(AnchorStubService.name);

  constructor(private readonly prisma: PrismaService) {}

  /**
   * Deposita BRL e minta STLT (1:1) em modo stub.
   */
  async depositBrlMintStlt(params: {
    userId: string;
    amountBRL: string;
    stellarAddress: string;
  }): Promise<DepositResult> {
    const amount = Number(params.amountBRL);
    if (!amount || amount <= 0 || !Number.isFinite(amount)) {
      return { ok: false, error: 'invalid_amount', mode: 'stub' };
    }

    if (!this.isValidStellarAddress(params.stellarAddress)) {
      return { ok: false, error: 'invalid_stellar_address', mode: 'stub' };
    }

    const txId = `STLT${Date.now()}${this.randomHex(4).toUpperCase()}`;

    await this.prisma.pixPayment.create({
      data: {
        userId: params.userId,
        txId,
        amount: params.amountBRL,
        cpf: 'synthetic',
        name: 'stub-user',
        stellarAddress: params.stellarAddress,
        qrCode: `pix://stub/${txId}`,
        pixKey: null,
        status: 'pending',
        expiresAt: new Date(Date.now() + 3600 * 1000),
      },
    });

    this.logger.log(
      `[ANCHOR_STUB] Deposit ${params.amountBRL} BRL → mint ${amount} STLT for ${params.userId}`,
    );

    return {
      ok: true,
      stltAmount: params.amountBRL,
      mode: 'stub',
      txId,
    };
  }

  /**
   * Queima STLT e retira BRL (1:1) em modo stub.
   */
  async burnStltWithdrawBrl(params: {
    userId: string;
    amountSTLT: string;
    pixKey: string;
    pixKeyType: 'cpf' | 'email' | 'phone' | 'random';
    stellarAddress: string;
  }): Promise<WithdrawResult> {
    const amount = Number(params.amountSTLT);
    if (!amount || amount <= 0 || !Number.isFinite(amount)) {
      return { ok: false, error: 'invalid_amount', mode: 'stub' };
    }

    if (!this.isValidStellarAddress(params.stellarAddress)) {
      return { ok: false, error: 'invalid_stellar_address', mode: 'stub' };
    }

    if (!this.isValidPixKey(params.pixKey, params.pixKeyType)) {
      return { ok: false, error: 'invalid_pix_key', mode: 'stub' };
    }

    const transferId = `TRF${Date.now()}${this.randomHex(3).toUpperCase()}`;

    await this.prisma.pixWithdrawal.create({
      data: {
        userId: params.userId,
        transferId,
        amount: params.amountSTLT,
        pixKey: params.pixKey,
        pixKeyType: params.pixKeyType,
        stellarAddress: params.stellarAddress,
        burnTxHash: 'stub-burn',
        status: 'processing',
      },
    });

    this.logger.log(
      `[ANCHOR_STUB] Burn ${params.amountSTLT} STLT → withdraw ${amount} BRL for ${params.userId}`,
    );

    return {
      ok: true,
      brlAmount: params.amountSTLT,
      mode: 'stub',
      transferId,
    };
  }

  private isValidStellarAddress(address: string): boolean {
    // Em modo stub, validação branda: começa com 'G' (tipo de chave pública Stellar).
    return typeof address === 'string' && address.startsWith('G');
  }

  private isValidPixKey(key: string, type: string): boolean {
    const digits = (key || '').replace(/\D/g, '');
    switch (type) {
      case 'cpf':
        return /^\d{11}$/.test(digits);
      case 'email':
        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(key || '');
      case 'phone':
        return /^\+?\d{10,15}$/.test(key || '');
      case 'random':
        return /^[a-f0-9]{8}-[a-f0-9]{4}-[1-5][a-f0-9]{3}-[ab89][a-f0-9]{3}-[a-f0-9]{12}$/.test(
          key || '',
        );
      default:
        return false;
    }
  }

  private randomHex(bytes: number): string {
    return randomBytes(bytes).toString('hex');
  }
}
