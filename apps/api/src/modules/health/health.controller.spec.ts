import { Test, TestingModule } from '@nestjs/testing';
import {
  DiskHealthIndicator,
  HealthCheckService,
  TypeOrmHealthIndicator,
} from '@nestjs/terminus';
import { HealthController } from './health.controller.js';
import { RedisHealthIndicator } from './indicators/redis.health.js';

describe('HealthController', () => {
  let controller: HealthController;
  const mockHealthCheckService = {
    check: vi.fn().mockResolvedValue({ status: 'ok' }),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [HealthController],
      providers: [
        { provide: HealthCheckService, useValue: mockHealthCheckService },
        { provide: DiskHealthIndicator, useValue: { checkStorage: vi.fn() } },
        { provide: TypeOrmHealthIndicator, useValue: { pingCheck: vi.fn() } },
        { provide: RedisHealthIndicator, useValue: { isHealthy: vi.fn() } },
      ],
    }).compile();

    controller = module.get<HealthController>(HealthController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  it('live() should return ok', () => {
    expect(controller.live()).toEqual({ message: 'ok' });
  });

  it('readiness() should invoke HealthCheckService.check', async () => {
    const result = await controller.readiness();
    expect(mockHealthCheckService.check).toHaveBeenCalledTimes(1);
    expect(result).toEqual({ status: 'ok' });
  });
});
