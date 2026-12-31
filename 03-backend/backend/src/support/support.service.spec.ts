import { Test } from '@nestjs/testing';
import { DeterministicSupportService } from './deterministic-support.service';
import { PrismaService } from '../prisma/prisma.service';
import { SupportRepository } from './support.repository';
import { SupportService } from './support.service';

describe('SupportService', () => {
  let service: SupportService;
  let repository: jest.Mocked<SupportRepository>;
  let deterministicSupport: jest.Mocked<DeterministicSupportService>;
  let prisma: any;

  beforeEach(async () => {
    repository = {
      createThread: jest.fn(),
      addMessage: jest.fn(),
      findThreadWithMessages: jest.fn(),
      listThreadsByUser: jest.fn(),
      updateStatus: jest.fn(),
    } as unknown as jest.Mocked<SupportRepository>;

    deterministicSupport = {
      generateAssistantReply: jest.fn(),
    } as unknown as jest.Mocked<DeterministicSupportService>;

    prisma = {
      kycProfile: { findFirst: jest.fn() },
      exchangeOrder: { findFirst: jest.fn() },
      pixPayment: { findFirst: jest.fn() },
      pixWithdrawal: { findFirst: jest.fn() },
    };

    const module = await Test.createTestingModule({
      providers: [
        SupportService,
        { provide: SupportRepository, useValue: repository },
        { provide: PrismaService, useValue: prisma },
        {
          provide: DeterministicSupportService,
          useValue: deterministicSupport,
        },
      ],
    }).compile();

    service = module.get(SupportService);
  });

  it('abre thread e adiciona resposta assistiva determinística', async () => {
    repository.createThread.mockResolvedValue({ id: 'thread-1' } as any);
    repository.findThreadWithMessages.mockResolvedValue({
      id: 'thread-1',
      userId: 'user-1',
      messages: [],
    } as any);
    deterministicSupport.generateAssistantReply.mockResolvedValue(
      'Seu saque esta em processamento.',
    );

    const result = await service.startThread({
      userId: 'user-1',
      subject: 'Saque PIX',
      initialMessage: 'Onde esta meu saque?',
    });

    expect(repository.addMessage).toHaveBeenNthCalledWith(
      1,
      expect.objectContaining({
        threadId: 'thread-1',
        senderType: 'user',
      }),
    );
    expect(repository.addMessage).toHaveBeenNthCalledWith(
      2,
      expect.objectContaining({
        threadId: 'thread-1',
        senderType: 'assistant',
        messageText: 'Seu saque esta em processamento.',
      }),
    );
    expect(result.id).toBe('thread-1');
    expect(deterministicSupport.generateAssistantReply).toHaveBeenCalledWith(
      'user-1',
      'Onde esta meu saque?',
    );
  });

  it('adiciona mensagem do usuario e gera nova resposta do assistente determinístico', async () => {
    repository.findThreadWithMessages
      .mockResolvedValueOnce({
        id: 'thread-1',
        userId: 'user-1',
        messages: [],
      } as any)
      .mockResolvedValueOnce({
        id: 'thread-1',
        userId: 'user-1',
        messages: [{ messageText: 'ok' }],
      } as any);
    deterministicSupport.generateAssistantReply.mockResolvedValue(
      'Seu KYC ainda esta pendente.',
    );

    const result = await service.addUserMessage({
      userId: 'user-1',
      threadId: 'thread-1',
      messageText: 'E meu KYC?',
    });

    expect(deterministicSupport.generateAssistantReply).toHaveBeenCalled();
    expect(repository.addMessage).toHaveBeenNthCalledWith(
      1,
      expect.objectContaining({ senderType: 'user' }),
    );
    expect(repository.addMessage).toHaveBeenNthCalledWith(
      2,
      expect.objectContaining({ senderType: 'assistant' }),
    );
    expect(result.id).toBe('thread-1');
  });

  it('lista threads do usuario', async () => {
    repository.listThreadsByUser.mockResolvedValue([
      { id: 'thread-1', userId: 'user-1' },
    ] as any);

    const result = await service.listThreads('user-1', 10);

    expect(repository.listThreadsByUser).toHaveBeenCalledWith('user-1', 10);
    expect(result).toHaveLength(1);
  });

  it('cria thread com canal deterministico', async () => {
    repository.createThread.mockResolvedValue({ id: 'thread-1' } as any);
    repository.findThreadWithMessages.mockResolvedValue({
      id: 'thread-1',
      userId: 'user-1',
      messages: [],
    } as any);
    deterministicSupport.generateAssistantReply.mockResolvedValue(
      'Como posso ajudar?',
    );

    await service.startThread({
      userId: 'user-1',
      subject: 'Duvida',
      initialMessage: 'Oi',
    });

    const createThreadCall = repository.createThread.mock.calls[0][0];
    expect(createThreadCall.metadata).toEqual({ createdBy: 'deterministic' });
    expect(createThreadCall.metadata.createdBy).toBe('deterministic');
  });
});
