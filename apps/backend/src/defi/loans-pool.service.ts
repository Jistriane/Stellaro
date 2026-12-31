import { Injectable, Logger } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

export interface LoanPosition {
  userId: string;
  poolId: string;
  collateralSupplied: string;
  debtAmount: string;
  collateralRatioBps: number;
}

export interface LoanResult {
  ok: boolean;
  action: 'supply' | 'borrow' | 'repay' | 'liquidate';
  poolId: string;
  userId: string;
  error?: string;
  txHash?: string;
  collateralSupplied?: string;
  debtAmount?: string;
  remainingDebt?: string;
  collateralRatioBps?: number;
}

/**
 * Simulação determinística do contrato loans_pool (Soroban).
 *
 * Implementa supply, borrow, repay e liquidate sem qualquer chamada on-chain.
 * Usa a mesma métrica de colateralização (bps) do CollateralMonitorService:
 *  - ratio >= 13000 bps (130%): saudável
 *  - 12000 <= ratio < 13000: preventivo
 *  - ratio < 12000 bps (120%): emergência, passível de liquidação
 *
 * Adequado para Testnet/stub sem custo de API paga.
 */
@Injectable()
export class LoansPoolService {
  private readonly logger = new Logger(LoansPoolService.name);

  // Limite mínimo de colateralização (120% = 12000 bps), alinhado ao CollateralMonitorService
  private readonly MIN_COLLATERAL_RATIO_BPS = 12000;

  // Posições em memória: chave = `poolId:userId`
  private readonly positions = new Map<string, {
    poolId: string;
    userId: string;
    collateralSupplied: number;
    debtAmount: number;
  }>();

  constructor(private readonly prisma: PrismaService) {}

  /**
   * Fornece colateral a um pool (determinístico, off-chain).
   */
  async supplyCollateral(params: {
    poolId: string;
    userId: string;
    asset: string;
    amount: string;
  }): Promise<LoanResult> {
    const amount = Number(params.amount);
    if (!amount || amount <= 0 || !Number.isFinite(amount)) {
      return {
        ok: false,
        action: 'supply',
        poolId: params.poolId,
        userId: params.userId,
        error: 'invalid_amount',
      };
    }

    const key = `${params.poolId}:${params.userId}`;
    let position = this.positions.get(key);

    if (!position) {
      position = {
        poolId: params.poolId,
        userId: params.userId,
        collateralSupplied: 0,
        debtAmount: 0,
      };
      this.positions.set(key, position);
    }

    position.collateralSupplied += amount;
    const ratioBps = position.debtAmount > 0
      ? Math.floor(position.collateralSupplied / position.debtAmount * 10000)
      : Number.MAX_SAFE_INTEGER;

    this.logger.log(
      `[LOANS_POOL_STUB] Supply ${params.amount} ${params.asset} to ${params.poolId} for ${params.userId}`,
    );

    return {
      ok: true,
      action: 'supply',
      poolId: params.poolId,
      userId: params.userId,
      collateralSupplied: position.collateralSupplied.toString(),
      debtAmount: position.debtAmount.toString(),
      collateralRatioBps: ratioBps,
    };
  }

  /**
   * Pega emprestado contra colateral fornecido (determinístico, off-chain).
   */
  async borrow(params: {
    poolId: string;
    userId: string;
    asset: string;
    amount: string;
    collateralRatioBps: number;
  }): Promise<LoanResult> {
    const key = `${params.poolId}:${params.userId}`;
    const position = this.positions.get(key);

    if (!position || position.collateralSupplied <= 0) {
      return {
        ok: false,
        action: 'borrow',
        poolId: params.poolId,
        userId: params.userId,
        error: 'no_collateral',
      };
    }

    const amount = Number(params.amount);
    if (!amount || amount <= 0 || !Number.isFinite(amount)) {
      return {
        ok: false,
        action: 'borrow',
        poolId: params.poolId,
        userId: params.userId,
        error: 'invalid_amount',
      };
    }

    const newDebt = position.debtAmount + amount;

    // O valor total da dívida não pode exceder o colateral fornecido (LTV <= 100% em modo stub).
    if (newDebt > position.collateralSupplied) {
      return {
        ok: false,
        action: 'borrow',
        poolId: params.poolId,
        userId: params.userId,
        error: 'insufficient_collateral',
      };
    }

    position.debtAmount = newDebt;

    const ratioBps = Math.floor(position.collateralSupplied / newDebt * 10000);

    this.logger.log(
      `[LOANS_POOL_STUB] Borrow ${params.amount} ${params.asset} from ${params.poolId} for ${params.userId} (ratio=${ratioBps} bps)`,
    );

    return {
      ok: true,
      action: 'borrow',
      poolId: params.poolId,
      userId: params.userId,
      debtAmount: newDebt.toString(),
      collateralRatioBps: ratioBps,
    };
  }

  /**
   * Paga dívida (determinístico, off-chain).
   */
  async repay(params: {
    poolId: string;
    userId: string;
    asset: string;
    amount: string;
  }): Promise<LoanResult> {
    const key = `${params.poolId}:${params.userId}`;
    const position = this.positions.get(key);
    const debtAmount = position ? position.debtAmount : 0;

    const amount = Number(params.amount);
    if (!amount || amount <= 0 || !Number.isFinite(amount)) {
      return {
        ok: false,
        action: 'repay',
        poolId: params.poolId,
        userId: params.userId,
        error: 'invalid_amount',
      };
    }

    if (amount > debtAmount) {
      return {
        ok: false,
        action: 'repay',
        poolId: params.poolId,
        userId: params.userId,
        error: 'repay_exceeds_debt',
      };
    }

    if (!position || position.debtAmount <= 0) {
      return {
        ok: false,
        action: 'repay',
        poolId: params.poolId,
        userId: params.userId,
        error: 'no_debt',
      };
    }
    const ratioBps = position.debtAmount > 0
      ? Math.floor(position.collateralSupplied / position.debtAmount * 10000)
      : Number.MAX_SAFE_INTEGER;

    this.logger.log(
      `[LOANS_POOL_STUB] Repay ${params.amount} ${params.asset} to ${params.poolId} for ${params.userId}`,
    );

    position.debtAmount -= amount;

    return {
      ok: true,
      action: 'repay',
      poolId: params.poolId,
      userId: params.userId,
      remainingDebt: position.debtAmount.toString(),
      debtAmount: position.debtAmount.toString(),
      collateralRatioBps: ratioBps,
    };
  }

  /**
   * Liquidata posição subcolateralizada (determinístico, off-chain).
   */
  async liquidate(params: {
    poolId: string;
    userId: string;
    liquidatorId: string;
    debtAsset: string;
    liquidationAmount: string;
  }): Promise<LoanResult> {
    const key = `${params.poolId}:${params.userId}`;
    const position = this.positions.get(key);

    if (!position || position.debtAmount <= 0) {
      return {
        ok: false,
        action: 'liquidate',
        poolId: params.poolId,
        userId: params.userId,
        error: 'no_position',
      };
    }

    const ratioBps = Math.floor(position.collateralSupplied / position.debtAmount * 10000);

    if (ratioBps >= this.MIN_COLLATERAL_RATIO_BPS) {
      return {
        ok: false,
        action: 'liquidate',
        poolId: params.poolId,
        userId: params.userId,
        error: 'position_healthy',
      };
    }

    const amount = Number(params.liquidationAmount);
    if (!amount || amount <= 0 || !Number.isFinite(amount)) {
      return {
        ok: false,
        action: 'liquidate',
        poolId: params.poolId,
        userId: params.userId,
        error: 'invalid_amount',
      };
    }

    // Reduz dívida proporcionalmente ao valor liquidado
    position.debtAmount = Math.max(0, position.debtAmount - amount);

    this.logger.log(
      `[LOANS_POOL_STUB] Liquidate ${params.liquidationAmount} ${params.debtAsset} for ${params.userId} by ${params.liquidatorId} (ratio was ${ratioBps} bps)`,
    );

    return {
      ok: true,
      action: 'liquidate',
      poolId: params.poolId,
      userId: params.userId,
      debtAmount: position.debtAmount.toString(),
      collateralRatioBps: ratioBps,
    };
  }

  /**
   * Retorna o estado atual de uma posição (determinístico).
   */
  getPosition(poolId: string, userId: string): LoanPosition {
    const key = `${poolId}:${userId}`;
    const position = this.positions.get(key);

    if (!position) {
      return {
        userId,
        poolId,
        collateralSupplied: '0',
        debtAmount: '0',
        collateralRatioBps: 0,
      };
    }

    const ratioBps = position.debtAmount > 0
      ? Math.floor(position.collateralSupplied / position.debtAmount * 10000)
      : Number.MAX_SAFE_INTEGER;

    return {
      userId: position.userId,
      poolId: position.poolId,
      collateralSupplied: position.collateralSupplied.toString(),
      debtAmount: position.debtAmount.toString(),
      collateralRatioBps: ratioBps,
    };
  }
}
