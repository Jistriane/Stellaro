import { PrismaService } from '../prisma/prisma.service';
import { DeterministicSupportService } from './deterministic-support.service';

describe('DeterministicSupportService', () => {
  let service: DeterministicSupportService;
  let prisma: any;

  beforeEach(() => {
    prisma = {
      kycProfile: { findFirst: jest.fn() },
      exchangeOrder: { findFirst: jest.fn() },
      pixPayment: { findFirst: jest.fn() },
      pixWithdrawal: { findFirst: jest.fn() },
    };
    service = new DeterministicSupportService(prisma as any);
  });

  it('responde de forma deterministica sem chamar servico externo de IA', async () => {
    prisma.kycProfile.findFirst.mockResolvedValue({ status: 'approved' });
    prisma.exchangeOrder.findFirst.mockResolvedValue(null);
    prisma.pixPayment.findFirst.mockResolvedValue(null);
    prisma.pixWithdrawal.findFirst.mockResolvedValue(null);

    const reply = await service.generateAssistantReply('user-1', 'Onde esta meu saque?');

    expect(typeof reply).toBe('string');
    expect(reply.length).toBeGreaterThan(0);
    // Resposta deve ser gerada localmente, sem servico externo de IA
    expect(reply.toLowerCase()).not.toContain('agente externo');
    expect(reply.toLowerCase()).not.toContain('ia externa');
  });

  it('usa o contexto do usuario para montar a resposta', async () => {
    prisma.kycProfile.findFirst.mockResolvedValue({ status: 'pendente' });
    prisma.exchangeOrder.findFirst.mockResolvedValue({
      id: 'order-1',
      status: 'completed',
    });
    prisma.pixPayment.findFirst.mockResolvedValue(null);
    prisma.pixWithdrawal.findFirst.mockResolvedValue(null);

    const reply = await service.generateAssistantReply('user-1', 'E meu KYC?');

    expect(reply).toContain('pendente');
  });

  it('nao depende de variaveis de ambiente de servico externo de IA', () => {
    const originalExternalSecret = process.env.EXTERNAL_AI_SECRET;
    const originalAgentUrl = process.env.AGENT_SERVICE_URL;
    delete process.env.EXTERNAL_AI_SECRET;
    delete process.env.AGENT_SERVICE_URL;

    expect(() => new DeterministicSupportService(prisma as any)).not.toThrow();

    process.env.EXTERNAL_AI_SECRET = originalExternalSecret;
    process.env.AGENT_SERVICE_URL = originalAgentUrl;
  });

  it('retorna resposta de fallback quando nao ha contexto disponível', async () => {
    prisma.kycProfile.findFirst.mockResolvedValue(null);
    prisma.exchangeOrder.findFirst.mockResolvedValue(null);
    prisma.pixPayment.findFirst.mockResolvedValue(null);
    prisma.pixWithdrawal.findFirst.mockResolvedValue(null);

    const reply = await service.generateAssistantReply('user-1', 'qualquer coisa');

    expect(typeof reply).toBe('string');
    expect(reply.length).toBeGreaterThan(0);
  });
});
