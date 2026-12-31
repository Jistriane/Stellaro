import { AnchorStubService } from './anchor-stub.service';

describe('AnchorStubService', () => {
  const prisma = {
    pixPayment: {
      create: jest.fn(),
      findUnique: jest.fn(),
      update: jest.fn(),
    },
    pixWithdrawal: {
      create: jest.fn(),
      findUnique: jest.fn(),
    },
  } as any;

  let service: AnchorStubService;

  beforeEach(() => {
    jest.clearAllMocks();
    service = new AnchorStubService(prisma);
  });

  describe('depositBrlMintStlt', () => {
    it('should mint STLT 1:1 for BRL deposit in stub mode', async () => {
      prisma.pixPayment.create.mockResolvedValue({
        id: 'pay-1',
        txId: 'STLT123',
        amount: '100.00',
        status: 'pending',
      });

      const result = await service.depositBrlMintStlt({
        userId: 'u1',
        amountBRL: '100.00',
        stellarAddress: 'GBXYZ...',
      });

      expect(result.ok).toBe(true);
      expect(result.stltAmount).toBe('100.00');
      expect(result.mode).toBe('stub');
      expect(prisma.pixPayment.create).toHaveBeenCalled();
    });

    it('should reject non-positive amount', async () => {
      const result = await service.depositBrlMintStlt({
        userId: 'u1',
        amountBRL: '0',
        stellarAddress: 'GBXYZ...',
      });

      expect(result.ok).toBe(false);
      expect(result.error).toBe('invalid_amount');
    });

    it('should reject invalid stellar address', async () => {
      const result = await service.depositBrlMintStlt({
        userId: 'u1',
        amountBRL: '100.00',
        stellarAddress: 'not-a-stellar-address',
      });

      expect(result.ok).toBe(false);
      expect(result.error).toBe('invalid_stellar_address');
    });
  });

  describe('burnStltWithdrawBrl', () => {
    it('should withdraw BRL 1:1 for STLT burn in stub mode', async () => {
      prisma.pixWithdrawal.create.mockResolvedValue({
        id: 'wd-1',
        transferId: 'TRF123',
        amount: '50.00',
        status: 'processing',
      });

      const result = await service.burnStltWithdrawBrl({
        userId: 'u1',
        amountSTLT: '50.00',
        pixKey: '12345678901',
        pixKeyType: 'cpf',
        stellarAddress: 'GBXYZ...',
      });

      expect(result.ok).toBe(true);
      expect(result.brlAmount).toBe('50.00');
      expect(result.mode).toBe('stub');
    });

    it('should reject non-positive burn amount', async () => {
      const result = await service.burnStltWithdrawBrl({
        userId: 'u1',
        amountSTLT: '-10',
        pixKey: '12345678901',
        pixKeyType: 'cpf',
        stellarAddress: 'GBXYZ...',
      });

      expect(result.ok).toBe(false);
      expect(result.error).toBe('invalid_amount');
    });

    it('should reject invalid pix key for cpf type', async () => {
      const result = await service.burnStltWithdrawBrl({
        userId: 'u1',
        amountSTLT: '50.00',
        pixKey: 'abc',
        pixKeyType: 'cpf',
        stellarAddress: 'GBXYZ...',
      });

      expect(result.ok).toBe(false);
      expect(result.error).toBe('invalid_pix_key');
    });
  });
});
