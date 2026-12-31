import { CpfValidationService } from './cpf-validation.service';

describe('CpfValidationService', () => {
  const prisma = {
    passkey: {
      findUnique: jest.fn(),
      update: jest.fn(),
    },
  } as any;

  let service: CpfValidationService;

  beforeEach(() => {
    jest.clearAllMocks();
    service = new CpfValidationService(prisma);
  });

  describe('validateCpf', () => {
    it('should accept a valid CPF with check digits', async () => {
      // 111.444.777-35 is a valid CPF
      const result = await service.validateCpf('111.444.777-35');
      expect(result.valid).toBe(true);
      expect(result.cpfDigits).toBe('11144477735');
    });

    it('should accept a valid CPF without formatting', async () => {
      const result = await service.validateCpf('52998224725');
      expect(result.valid).toBe(true);
    });

    it('should reject CPF with wrong length', async () => {
      const result = await service.validateCpf('123456789');
      expect(result.valid).toBe(false);
      expect(result.error).toBe('invalid_length');
    });

    it('should reject CPF with all same digits', async () => {
      const result = await service.validateCpf('11111111111');
      expect(result.valid).toBe(false);
      expect(result.error).toBe('invalid_sequence');
    });

    it('should reject CPF with wrong check digit', async () => {
      const result = await service.validateCpf('11144477736'); // last digit wrong
      expect(result.valid).toBe(false);
      expect(result.error).toBe('invalid_check_digit');
    });

    it('should reject empty CPF', async () => {
      const result = await service.validateCpf('');
      expect(result.valid).toBe(false);
      expect(result.error).toBe('invalid_length');
    });
  });

  describe('validateAndCreateSession', () => {
    it('should create passkey session when CPF is valid', async () => {
      prisma.passkey.findUnique.mockResolvedValue({
        credentialId: 'cred1',
        userId: 'u1',
        signCount: 5,
      });
      prisma.passkey.update.mockResolvedValue({});

      const result = await service.validateAndCreateSession(
        'u1',
        'cred1',
        '111.444.777-35',
      );

      expect(result.ok).toBe(true);
      expect(result.cpfValid).toBe(true);
      expect(result.session).toBeDefined();
      expect(result.session.userId).toBe('u1');
    });

    it('should not create session when CPF is invalid', async () => {
      const result = await service.validateAndCreateSession(
        'u1',
        'cred1',
        '123456789',
      );

      expect(result.ok).toBe(false);
      expect(result.cpfValid).toBe(false);
      expect(result.session).toBeUndefined();
    });

    it('should not create session when passkey is invalid', async () => {
      prisma.passkey.findUnique.mockResolvedValue(null);

      const result = await service.validateAndCreateSession(
        'u1',
        'invalid',
        '111.444.777-35',
      );

      expect(result.ok).toBe(false);
      expect(result.cpfValid).toBe(true);
      expect(result.session).toBeUndefined();
      expect(result.error).toBe('invalid_passkey');
    });
  });
});
