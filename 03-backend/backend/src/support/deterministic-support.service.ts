import { Injectable, Logger } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

type UserContext = {
  kycStatus?: string | null;
  latestOrderId?: string | null;
  latestOrderStatus?: string | null;
  latestPixDepositStatus?: string | null;
  latestPixWithdrawalStatus?: string | null;
};

@Injectable()
export class DeterministicSupportService {
  private readonly logger = new Logger(DeterministicSupportService.name);

  constructor(private readonly prisma: PrismaService) {}

  async generateAssistantReply(
    userId: string,
    message: string,
  ): Promise<string> {
    const context = await this.buildSupportContext(userId);
    const normalized = message.toLowerCase().trim();

    return this.deterministicReply(normalized, context);
  }

  private async buildSupportContext(userId: string): Promise<UserContext> {
    const [latestKyc, latestOrder, latestPixDeposit, latestPixWithdrawal] =
      await Promise.all([
        this.prisma.kycProfile.findFirst({
          where: { userId },
          orderBy: { updatedAt: 'desc' },
        }),
        this.prisma.exchangeOrder.findFirst({
          where: { userId },
          orderBy: { createdAt: 'desc' },
        }),
        this.prisma.pixPayment.findFirst({
          where: { userId },
          orderBy: { createdAt: 'desc' },
        }),
        this.prisma.pixWithdrawal.findFirst({
          where: { userId },
          orderBy: { createdAt: 'desc' },
        }),
      ]);

    return {
      kycStatus: latestKyc?.status ?? null,
      latestOrderId: latestOrder?.id ?? null,
      latestOrderStatus: latestOrder?.status ?? null,
      latestPixDepositStatus: latestPixDeposit?.status ?? null,
      latestPixWithdrawalStatus: latestPixWithdrawal?.status ?? null,
    };
  }

  private deterministicReply(
    normalized: string,
    ctx: UserContext,
  ): string {
    const hints: string[] = [];

    if (ctx.kycStatus) hints.push(`KYC: ${ctx.kycStatus}`);
    if (ctx.latestOrderStatus)
      hints.push(`ordem: ${ctx.latestOrderStatus}`);
    if (ctx.latestPixDepositStatus)
      hints.push(`deposito PIX: ${ctx.latestPixDepositStatus}`);
    if (ctx.latestPixWithdrawalStatus)
      hints.push(`saque PIX: ${ctx.latestPixWithdrawalStatus}`);

    const hasKycKeyword =
      normalized.includes('kyc') || normalized.includes('identidade');
    const hasSaqueKeyword =
      normalized.includes('saque') || normalized.includes('withdraw');
    const hasDepositoKeyword =
      normalized.includes('deposito') || normalized.includes('pix');
    const hasPedidoKeyword =
      normalized.includes('pedido') || normalized.includes('order');
    const hasSaldoKeyword = normalized.includes('saldo') || normalized.includes('balance');

    if (hasKycKeyword && ctx.kycStatus) {
      return `Seu KYC esta com status: ${ctx.kycStatus}. ${this.contextHint(hints)}`;
    }
    if (hasSaqueKeyword && ctx.latestPixWithdrawalStatus) {
      return `Seu saque mais recente esta com status: ${ctx.latestPixWithdrawalStatus}. ${this.contextHint(hints)}`;
    }
    if (hasDepositoKeyword && ctx.latestPixDepositStatus) {
      return `Seu deposito PIX mais recente esta com status: ${ctx.latestPixDepositStatus}. ${this.contextHint(hints)}`;
    }
    if (hasPedidoKeyword && ctx.latestOrderStatus) {
      return `Seu pedido mais recente esta com status: ${ctx.latestOrderStatus}. ${this.contextHint(hints)}`;
    }
    if (hasSaldoKeyword) {
      return `Para consultar seu saldo, acesse a carteira no aplicativo. ${this.contextHint(hints)}`;
    }

    if (hints.length > 0) {
      return `Consultei seu contexto atual. ${hints.join(', ')}. Posso ajudar com KYC, pedidos, depositos PIX ou saques.`;
    }

    return 'Nao consegui consultar o agente agora, mas posso continuar com suporte read-only usando o contexto local da sua conta.';
  }

  private contextHint(hints: string[]): string {
    return hints.length > 0 ? ` Contexto: ${hints.join(', ')}.` : '';
  }
}
