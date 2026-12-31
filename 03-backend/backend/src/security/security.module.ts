import { Module } from '@nestjs/common';
import { SecurityService } from './security.service';
import { SecurityController } from './security.controller';
import { PrismaModule } from '../prisma/prisma.module';
import { RedisModule } from '../redis/redis.module';
import { PasskeyModule } from '../passkey/passkey.module';
import { SessionGuard } from '../auth/session.guard';
import { MfaGuard } from '../auth/mfa.guard';
import { AdminGuard } from '../auth/admin.guard';
import { HsmService } from './hsm.service';
import { DeterministicRiskGuard } from '../auth/deterministic-risk.guard';
import { RiskController } from './risk.controller';
import { CollateralMonitorService } from './collateral-monitor.service';
import { COLLATERAL_THRESHOLDS } from './collateral-monitor.service';
import { NotificationsModule } from '../notifications/notifications.module';
import { ReflectorModule } from '../reflector/reflector.module';

@Module({
  imports: [
    PrismaModule,
    RedisModule,
    PasskeyModule,
    NotificationsModule,
    ReflectorModule,
  ],
  providers: [
    SecurityService,
    SessionGuard,
    MfaGuard,
    AdminGuard,
    HsmService,
    DeterministicRiskGuard,
    CollateralMonitorService,
    { provide: COLLATERAL_THRESHOLDS, useValue: { preventive: 13000, emergency: 12000 } },
  ],
  controllers: [SecurityController, RiskController],
  exports: [
    SecurityService,
    SessionGuard,
    MfaGuard,
    AdminGuard,
    HsmService,
    DeterministicRiskGuard,
    CollateralMonitorService,
  ],
})
export class SecurityModule {}
