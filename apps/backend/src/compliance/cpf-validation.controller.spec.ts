import { CpfValidationController } from './cpf-validation.controller';

describe('CpfValidationController', () => {
  const service = {
    validateCpf: jest.fn(),
    validateAndCreateSession: jest.fn(),
  };
  let controller: CpfValidationController;

  beforeEach(() => {
    jest.clearAllMocks();
    controller = new CpfValidationController(service as any);
  });

  it('validates CPF syntactically', async () => {
    service.validateCpf.mockResolvedValue({ valid: true, cpfDigits: '11144477735' });
    await expect(controller.validate({ cpf: '111.444.777-35' })).resolves.toEqual({
      valid: true,
      cpfDigits: '11144477735',
    });
  });

  it('creates passkey session after CPF validation', async () => {
    service.validateAndCreateSession.mockResolvedValue({ ok: true, cpfValid: true });
    await expect(
      controller.validateAndCreateSession({ userId: 'u1', credentialId: 'cred1', cpf: '11144477735' }),
    ).resolves.toEqual({ ok: true, cpfValid: true });
    expect(service.validateAndCreateSession).toHaveBeenCalledWith('u1', 'cred1', '11144477735');
  });
});
