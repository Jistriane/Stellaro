import { Body, Controller, Get, Param, Post } from '@nestjs/common';
import { LoansPoolService } from './loans-pool.service';

@Controller('defi/loans-pool')
export class LoansPoolController {
  constructor(private readonly loansPool: LoansPoolService) {}

  @Post('supply')
  async supply(
    @Body()
    body: { poolId: string; userId: string; asset: string; amount: string },
  ) {
    return this.loansPool.supplyCollateral({
      poolId: body?.poolId ?? '',
      userId: body?.userId ?? '',
      asset: body?.asset ?? '',
      amount: body?.amount ?? '',
    });
  }

  @Post('borrow')
  async borrow(
    @Body()
    body: {
      poolId: string;
      userId: string;
      asset: string;
      amount: string;
      collateralRatioBps: number;
    },
  ) {
    return this.loansPool.borrow({
      poolId: body?.poolId ?? '',
      userId: body?.userId ?? '',
      asset: body?.asset ?? '',
      amount: body?.amount ?? '',
      collateralRatioBps: Number(body?.collateralRatioBps ?? 0),
    });
  }

  @Post('repay')
  async repay(
    @Body()
    body: { poolId: string; userId: string; asset: string; amount: string },
  ) {
    return this.loansPool.repay({
      poolId: body?.poolId ?? '',
      userId: body?.userId ?? '',
      asset: body?.asset ?? '',
      amount: body?.amount ?? '',
    });
  }

  @Post('liquidate')
  async liquidate(
    @Body()
    body: {
      poolId: string;
      userId: string;
      liquidatorId: string;
      debtAsset: string;
      liquidationAmount: string;
    },
  ) {
    return this.loansPool.liquidate({
      poolId: body?.poolId ?? '',
      userId: body?.userId ?? '',
      liquidatorId: body?.liquidatorId ?? '',
      debtAsset: body?.debtAsset ?? '',
      liquidationAmount: body?.liquidationAmount ?? '',
    });
  }

  @Get('position/:poolId/:userId')
  getPosition(
    @Param('poolId') poolId: string,
    @Param('userId') userId: string,
  ) {
    return this.loansPool.getPosition(poolId, userId);
  }
}
