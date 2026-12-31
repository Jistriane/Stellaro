import { LoansPoolController } from './loans-pool.controller';

describe('LoansPoolController', () => {
  const service = {
    supplyCollateral: jest.fn(),
    borrow: jest.fn(),
    repay: jest.fn(),
    liquidate: jest.fn(),
    getPosition: jest.fn(),
  };
  let controller: LoansPoolController;

  beforeEach(() => {
    jest.clearAllMocks();
    controller = new LoansPoolController(service as any);
  });

  it('delegates deterministic supply and position query', async () => {
    service.supplyCollateral.mockResolvedValue({ ok: true, action: 'supply' });
    service.getPosition.mockReturnValue({ collateralSupplied: '1000', debtAmount: '0' });
    await expect(
      controller.supply({ poolId: 'p1', userId: 'u1', asset: 'XLM', amount: '1000' }),
    ).resolves.toEqual({ ok: true, action: 'supply' });
    expect(controller.getPosition('p1', 'u1')).toEqual({ collateralSupplied: '1000', debtAmount: '0' });
  });

  it('delegates borrow, repay and liquidate', async () => {
    service.borrow.mockResolvedValue({ ok: true, action: 'borrow' });
    service.repay.mockResolvedValue({ ok: true, action: 'repay' });
    service.liquidate.mockResolvedValue({ ok: true, action: 'liquidate' });
    await controller.borrow({ poolId: 'p1', userId: 'u1', asset: 'STLT', amount: '100', collateralRatioBps: 15000 });
    await controller.repay({ poolId: 'p1', userId: 'u1', asset: 'STLT', amount: '50' });
    await controller.liquidate({ poolId: 'p1', userId: 'u1', liquidatorId: 'l1', debtAsset: 'STLT', liquidationAmount: '10' });
    expect(service.borrow).toHaveBeenCalled();
    expect(service.repay).toHaveBeenCalled();
    expect(service.liquidate).toHaveBeenCalled();
  });
});
