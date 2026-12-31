import { AnchorStubController } from './anchor-stub.controller';

describe('AnchorStubController', () => {
  const service = {
    depositBrlMintStlt: jest.fn(),
    burnStltWithdrawBrl: jest.fn(),
  };
  let controller: AnchorStubController;

  beforeEach(() => {
    jest.clearAllMocks();
    controller = new AnchorStubController(service as any);
  });

  it('exposes stub status for Testnet', () => {
    expect(controller.getStatus()).toEqual(
      expect.objectContaining({ mode: 'stub', network: 'testnet' }),
    );
  });

  it('delegates deposit flow', async () => {
    service.depositBrlMintStlt.mockResolvedValue({ ok: true, stltAmount: '100', mode: 'stub' });
    await expect(
      controller.deposit({ userId: 'u1', amountBRL: '100', stellarAddress: 'GABC' }),
    ).resolves.toEqual({ ok: true, stltAmount: '100', mode: 'stub' });
  });

  it('delegates withdraw flow', async () => {
    service.burnStltWithdrawBrl.mockResolvedValue({ ok: true, brlAmount: '50', mode: 'stub' });
    await expect(
      controller.withdraw({
        userId: 'u1',
        amountSTLT: '50',
        pixKey: '11144477735',
        pixKeyType: 'cpf',
        stellarAddress: 'GABC',
      }),
    ).resolves.toEqual({ ok: true, brlAmount: '50', mode: 'stub' });
  });
});
