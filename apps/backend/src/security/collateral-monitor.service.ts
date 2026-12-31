import {
  Injectable,
  Logger,
  OnModuleInit,
  OnModuleDestroy,
  Inject,
  Optional,
} from '@nestjs/common';
import { Gauge, register } from 'prom-client';
import { NotificationService } from '../notifications/notification.service';
import { ReflectorService } from '../reflector/reflector.service';

export interface CollateralSnapshot {
  userId: string;
  collateralValueUsd: number;
  debtUsd: number;
  ratioBps: number;
  timestamp: Date;
}

export interface CollateralThresholds {
  /** Preventive warning threshold in bps (default 13000 = 130%) */
  preventive: number;
  /** Emergency threshold in bps (default 12000 = 120%) */
  emergency: number;
}

export const COLLATERAL_THRESHOLDS = 'COLLATERAL_THRESHOLDS';

/**
 * Monitors STLT collateralization ratio and exposes a Prometheus gauge.
 *
 * Emits the `stellaro_stlt_collateral_ratio_bps` metric and triggers
 * automatic alerts when the ratio crosses configurable thresholds:
 *  - ratio < emergency (default 12000 bps = 120%): emergency — undercollateralized, minting frozen
 *  - emergency <= ratio < preventive (default 13000 bps = 130%): preventive — monitor closely
 *  - ratio >= preventive (default 13000 bps = 130%): healthy — normal operation
 */
@Injectable()
export class CollateralMonitorService implements OnModuleInit, OnModuleDestroy {
  private readonly logger = new Logger(CollateralMonitorService.name);

  private intervals: NodeJS.Timeout[] = [];
  private readonly thresholds: CollateralThresholds;

  /** Prometheus gauge: STLT collateralization ratio in basis points. */
  static readonly ratioGauge: Gauge<string> = new Gauge({
    name: 'stellaro_stlt_collateral_ratio_bps',
    help: 'STLT collateralization ratio in basis points (10000 = 100%)',
    labelNames: ['userId'],
  });

  constructor(
    private readonly notification: NotificationService,
    private readonly reflector: ReflectorService,
    @Optional()
    @Inject(COLLATERAL_THRESHOLDS)
    thresholds?: CollateralThresholds,
  ) {
    this.thresholds = thresholds ?? {
      preventive: 13000, // 130% — below this = preventive warning
      emergency: 12000, // 120% — below this = emergency (undercollateralized)
    };

    // Register the gauge in the default prom-client registry so it is
    // scrapable by Prometheus via /metrics. Idempotent across module
    // instances (e.g. one TestingModule per test in beforeEach).
    try {
      register.registerMetric(CollateralMonitorService.ratioGauge);
    } catch {
      // metric already registered — safe to reuse the existing gauge
    }
  }

  onModuleInit(): void {
    this.logger.log(
      `CollateralMonitorService initialized (preventive < ${this.thresholds.preventive} bps, emergency < ${this.thresholds.emergency} bps)`,
    );
  }

  onModuleDestroy(): void {
    for (const interval of this.intervals) {
      clearInterval(interval);
    }
    this.intervals = [];
  }

  /**
   * Evaluate a collateral snapshot, update the Prometheus gauge, and emit
   * alerts when thresholds are crossed. Returns the evaluated snapshot.
   */
  async evaluate(
    userId: string,
    collateralValueUsd: number,
    debtUsd: number,
  ): Promise<CollateralSnapshot> {
    const ratioBps =
      debtUsd <= 0
        ? collateralValueUsd > 0
          ? Number.MAX_SAFE_INTEGER
          : 0
        : Math.round((collateralValueUsd / debtUsd) * 10_000);

    const snapshot: CollateralSnapshot = {
      userId,
      collateralValueUsd,
      debtUsd,
      ratioBps,
      timestamp: new Date(),
    };

    // Update Prometheus gauge (labelled by userId).
    CollateralMonitorService.ratioGauge.set({ userId }, ratioBps);

    this.logger.debug(
      `Collateral check for ${userId}: ratio=${ratioBps} bps (${(ratioBps / 100).toFixed(2)}%), collateral=$${collateralValueUsd}, debt=$${debtUsd}`,
    );

    // Emit alerts based on thresholds.
    // preventive (13000 = 130%) is the upper bound: below it = warning.
    // emergency (12000 = 120%) is the lower bound: below it = emergency.
    if (debtUsd > 0 && ratioBps < this.thresholds.emergency) {
      await this.notification.sendUndercollateralizationAlert(
        ratioBps / 100,
        this.thresholds.emergency / 100,
        { userId, collateralValueUsd, debtUsd, ratioBps },
      );
    } else if (debtUsd > 0 && ratioBps < this.thresholds.preventive) {
      await this.notification.sendWarningAlert(
        ratioBps / 100,
        this.thresholds.preventive / 100,
        { userId, collateralValueUsd, debtUsd, ratioBps },
      );
    }

    return snapshot;
  }

  /**
   * Evaluate collateral using live prices from Reflector. Converts raw
   * collateral and debt asset amounts to USD before computing the ratio.
   */
  async evaluateWithPrices(
    userId: string,
    collateralAmount: number,
    collateralAssetCode: string,
    debtAmount: number,
    debtAssetCode: string,
  ): Promise<CollateralSnapshot> {
    const [collateralPrice, debtPrice] = await Promise.all([
      this.reflector.getPrice(collateralAssetCode),
      this.reflector.getPrice(debtAssetCode),
    ]);

    const collateralValueUsd = collateralAmount * collateralPrice.price;
    const debtUsd = debtAmount * debtPrice.price;

    return this.evaluate(userId, collateralValueUsd, debtUsd);
  }

  /**
   * Start a periodic monitoring loop (interval in ms).
   */
  startPolling(
    intervalMs: number,
    check: () => Promise<void>,
  ): NodeJS.Timeout {
    const interval = setInterval(async () => {
      try {
        await check();
      } catch (error: unknown) {
        const message =
          error instanceof Error ? error.message : String(error);
        this.logger.error(`Polling check failed: ${message}`);
      }
    }, intervalMs);

    this.intervals.push(interval);
    return interval;
  }

  /** Get the current Prometheus registry output (for /metrics scraping). */
  async getMetrics(): Promise<string> {
    return register.metrics();
  }
}
