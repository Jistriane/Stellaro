import { LoansPoolService } from './loans-pool.service';

describe('LoansPoolService', () => {
  const prisma = {
    riskExecution: {
      create: jest.fn(),
    },
    auditLog: {
      create: jest.fn(),
    },
  } as any;

  let service: LoansPoolService;

  beforeEach(() => {
    jest.clearAllMocks();
    service = new LoansPoolService(prisma);
  });

  describe('supplyCollateral', () => {
    it('should supply collateral to a pool deterministically', async () => {
      const result = await service.supplyCollateral({
        poolId: 'pool-1',
        userId: 'u1',
        asset: 'XLM',
        amount: '1000',
      });

      expect(result.ok).toBe(true);
      expect(result.action).toBe('supply');
      expect(result.poolId).toBe('pool-1');
      expect(result.userId).toBe('u1');
      expect(result.collateralSupplied).toBe('1000');
    });

    it('should reject non-positive amount', async () => {
      const result = await service.supplyCollateral({
        poolId: 'pool-1',
        userId: 'u1',
        asset: 'XLM',
        amount: '0',
      });

      expect(result.ok).toBe(false);
      expect(result.error).toBe('invalid_amount');
    });
  });

  describe('borrow', () => {
    it('should borrow against supplied collateral deterministically', async () => {
      // First supply collateral
      await service.supplyCollateral({
        poolId: 'pool-1',
        userId: 'u1',
        asset: 'XLM',
        amount: '1000',
      });

      // Then borrow 50% of collateral value
      const result = await service.borrow({
        poolId: 'pool-1',
        userId: 'u1',
        asset: 'STLT',
        amount: '400',
        collateralRatioBps: 25000, // 250% collateralization
      });

      expect(result.ok).toBe(true);
      expect(result.action).toBe('borrow');
      expect(result.debtAmount).toBe('400');
    });

    it('should reject borrow exceeding collateral', async () => {
      await service.supplyCollateral({
        poolId: 'pool-1',
        userId: 'u1',
        asset: 'XLM',
        amount: '1000',
      });

      // Try to borrow more than collateral allows (10x collateral)
      const result = await service.borrow({
        poolId: 'pool-1',
        userId: 'u1',
        asset: 'STLT',
        amount: '20000',
        collateralRatioBps: 500, // 5% - way too risky
      });

      expect(result.ok).toBe(false);
      expect(result.error).toBe('insufficient_collateral');
    });

    it('should reject borrow with no collateral supplied', async () => {
      const result = await service.borrow({
        poolId: 'pool-1',
        userId: 'u2',
        asset: 'STLT',
        amount: '100',
        collateralRatioBps: 25000,
      });

      expect(result.ok).toBe(false);
      expect(result.error).toBe('no_collateral');
    });
  });

  describe('repay', () => {
    it('should repay debt deterministically', async () => {
      await service.supplyCollateral({
        poolId: 'pool-1',
        userId: 'u1',
        asset: 'XLM',
        amount: '1000',
      });
      await service.borrow({
        poolId: 'pool-1',
        userId: 'u1',
        asset: 'STLT',
        amount: '400',
        collateralRatioBps: 25000,
      });

      const result = await service.repay({
        poolId: 'pool-1',
        userId: 'u1',
        asset: 'STLT',
        amount: '200',
      });

      expect(result.ok).toBe(true);
      expect(result.action).toBe('repay');
      expect(result.remainingDebt).toBe('200');
    });

    it('should reject repay exceeding debt', async () => {
      const result = await service.repay({
        poolId: 'pool-1',
        userId: 'u1',
        asset: 'STLT',
        amount: '999999',
      });

      expect(result.ok).toBe(false);
      expect(result.error).toBe('repay_exceeds_debt');
    });
  });

  describe('liquidate', () => {
    it('should liquidate undercollateralized position deterministically', async () => {
      await service.supplyCollateral({
        poolId: 'pool-1',
        userId: 'u1',
        asset: 'XLM',
        amount: '1000',
      });
      await service.borrow({
        poolId: 'pool-1',
        userId: 'u1',
        asset: 'STLT',
        amount: '900', // 90% of collateral value → undercollateralized
        collateralRatioBps: 11000, // 110% - below emergency threshold
      });

      const result = await service.liquidate({
        poolId: 'pool-1',
        userId: 'u1',
        liquidatorId: 'liquidator-1',
        debtAsset: 'STLT',
        liquidationAmount: '450',
      });

      expect(result.ok).toBe(true);
      expect(result.action).toBe('liquidate');
    });

    it('should not liquidate healthy position', async () => {
      await service.supplyCollateral({
        poolId: 'pool-1',
        userId: 'u1',
        asset: 'XLM',
        amount: '1000',
      });
      await service.borrow({
        poolId: 'pool-1',
        userId: 'u1',
        asset: 'STLT',
        amount: '400',
        collateralRatioBps: 25000, // 250% - healthy
      });

      const result = await service.liquidate({
        poolId: 'pool-1',
        userId: 'u1',
        liquidatorId: 'liquidator-1',
        debtAsset: 'STLT',
        liquidationAmount: '200',
      });

      expect(result.ok).toBe(false);
      expect(result.error).toBe('position_healthy');
    });
  });

  describe('getPosition', () => {
    it('should return position state deterministically', async () => {
      await service.supplyCollateral({
        poolId: 'pool-1',
        userId: 'u1',
        asset: 'XLM',
        amount: '1000',
      });
      await service.borrow({
        poolId: 'pool-1',
        userId: 'u1',
        asset: 'STLT',
        amount: '400',
        collateralRatioBps: 25000,
      });

      const position = service.getPosition('pool-1', 'u1');

      expect(position.userId).toBe('u1');
      expect(position.collateralSupplied).toBe('1000');
      expect(position.debtAmount).toBe('400');
      expect(position.collateralRatioBps).toBe(25000);
    });

    it('should return empty position for unknown user', async () => {
      const position = service.getPosition('pool-1', 'unknown');

      expect(position.collateralSupplied).toBe('0');
      expect(position.debtAmount).toBe('0');
    });
  });
});
