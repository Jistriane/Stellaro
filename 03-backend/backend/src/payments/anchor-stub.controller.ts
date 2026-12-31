import { Body, Controller, Get, Post } from '@nestjs/common';
import { AnchorStubService } from './anchor-stub.service';

@Controller('payments/anchor-stub')
export class AnchorStubController {
  constructor(private readonly anchorStub: AnchorStubService) {}

  @Get('status')
  getStatus() {
    return {
      mode: 'stub',
      network: 'testnet',
      rate: '1 BRL = 1 STLT',
      depositFlow: 'depositBrlMintStlt',
      withdrawFlow: 'burnStltWithdrawBrl',
    };
  }

  @Post('deposit')
  async deposit(
    @Body() body: { userId: string; amountBRL: string; stellarAddress: string },
  ) {
    return this.anchorStub.depositBrlMintStlt({
      userId: body?.userId ?? '',
      amountBRL: body?.amountBRL ?? '',
      stellarAddress: body?.stellarAddress ?? '',
    });
  }

  @Post('withdraw')
  async withdraw(
    @Body()
    body: {
      userId: string;
      amountSTLT: string;
      pixKey: string;
      pixKeyType: 'cpf' | 'email' | 'phone' | 'random';
      stellarAddress: string;
    },
  ) {
    return this.anchorStub.burnStltWithdrawBrl({
      userId: body?.userId ?? '',
      amountSTLT: body?.amountSTLT ?? '',
      pixKey: body?.pixKey ?? '',
      pixKeyType: body?.pixKeyType ?? 'cpf',
      stellarAddress: body?.stellarAddress ?? '',
    });
  }
}
