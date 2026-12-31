import { Test, TestingModule } from '@nestjs/testing';
import { CollateralMonitorService, COLLATERAL_THRESHOLDS } from './collateral-monitor.service';
import { NotificationService } from '../notifications/notification.service';
import { ReflectorService } from '../reflector/reflector.service';

describe('CollateralMonitorService', () => {
  let service: CollateralMonitorService;
  let notification: jest.Mocked<NotificationService>;
  let reflector: jest.Mocked<ReflectorService>;

  const mockNotification = {
    sendUndercollateralizationAlert: jest.fn(),
    sendWarningAlert: jest.fn(),
  };

  const mockReflector = {
    getPrice: jest.fn(),
  };

  beforeEach(async () => {
    jest.clearAllMocks();

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        CollateralMonitorService,
        { provide: NotificationService, useValue: mockNotification },
        { provide: ReflectorService, useValue: mockReflector },
        { provide: COLLATERAL_THRESHOLDS, useValue: { preventive: 13000, emergency: 12000 } },
      ],
    }).compile();

    service = module.get(CollateralMonitorService);
    notification = module.get(NotificationService);
    reflector = module.get(ReflectorService);
  });

  describe('evaluate', () => {
    it('should record healthy ratio (>130%) without alerts', async () => {
      const snapshot = await service.evaluate('user-1', 1500, 1000); // 15000 bps = 150%

      expect(snapshot.ratioBps).toBe(15000);
      expect(snapshot.userId).toBe('user-1');
      expect(notification.sendUndercollateralizationAlert).not.toHaveBeenCalled();
      expect(notification.sendWarningAlert).not.toHaveBeenCalled();
    });

    it('should trigger preventive alert for ratio in 120%..130%', async () => {
      // 12500 bps = 125% -> between preventive(13000) and emergency(12000)
      await service.evaluate('user-2', 1250, 1000);

      expect(notification.sendWarningAlert).toHaveBeenCalledWith(
        125,
        130,
        expect.objectContaining({ userId: 'user-2', ratioBps: 12500 }),
      );
      expect(notification.sendUndercollateralizationAlert).not.toHaveBeenCalled();
    });

    it('should trigger emergency alert for ratio <120%', async () => {
      // 11000 bps = 110% -> below emergency threshold (12000)
      await service.evaluate('user-3', 1100, 1000);

      expect(notification.sendUndercollateralizationAlert).toHaveBeenCalledWith(
        110,
        120,
        expect.objectContaining({ userId: 'user-3', ratioBps: 11000 }),
      );
      expect(notification.sendWarningAlert).not.toHaveBeenCalled();
    });

    it('should treat exactly 130% as healthy and exactly 120% as preventive', async () => {
      await service.evaluate('user-boundary-130', 1300, 1000);
      expect(notification.sendWarningAlert).not.toHaveBeenCalled();
      expect(notification.sendUndercollateralizationAlert).not.toHaveBeenCalled();

      await service.evaluate('user-boundary-120', 1200, 1000);
      expect(notification.sendWarningAlert).toHaveBeenLastCalledWith(
        120,
        130,
        expect.objectContaining({ userId: 'user-boundary-120', ratioBps: 12000 }),
      );
      expect(notification.sendUndercollateralizationAlert).not.toHaveBeenCalled();
    });

    it('should handle zero debt gracefully', async () => {
      const snapshot = await service.evaluate('user-4', 500, 0);

      expect(snapshot.ratioBps).toBe(Number.MAX_SAFE_INTEGER);
      expect(notification.sendUndercollateralizationAlert).not.toHaveBeenCalled();
    });

    it('should update the Prometheus gauge', async () => {
      await service.evaluate('user-5', 1300, 1000); // 13000 bps

      // Gauge value is stored internally; verify via metrics output.
      const metrics = await service.getMetrics();
      expect(metrics).toContain('stellaro_stlt_collateral_ratio_bps');
    });
  });

  describe('evaluateWithPrices', () => {
    it('should compute ratio using Reflector prices', async () => {
      mockReflector.getPrice
        .mockResolvedValueOnce({ symbol: 'XLM', price: 0.5, timestamp: Date.now(), source: 'reflector' })
        .mockResolvedValueOnce({ symbol: 'STLT', price: 1.0, timestamp: Date.now(), source: 'reflector' });

      // collateral: 2000 XLM * 0.5 = 1000 USD; debt: 500 STLT * 1.0 = 500 USD -> 20000 bps = 200%
      const snapshot = await service.evaluateWithPrices(
        'user-6',
        2000,
        'XLM',
        500,
        'STLT',
      );

      expect(snapshot.ratioBps).toBe(20000);
      expect(mockReflector.getPrice).toHaveBeenCalledTimes(2);
      expect(notification.sendUndercollateralizationAlert).not.toHaveBeenCalled();
    });
  });
});
