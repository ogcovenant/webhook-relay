import { Controller, Get } from '@nestjs/common';
import {
  DiskHealthIndicator,
  HealthCheck,
  HealthCheckService,
  TypeOrmHealthIndicator,
} from '@nestjs/terminus';
import { RedisHealthIndicator } from './indicators/redis.health.js';

@Controller('health')
export class HealthController {
  constructor(
    private readonly healthCheckService: HealthCheckService,
    private readonly diskCheckService: DiskHealthIndicator,
    private readonly dbCheckService: TypeOrmHealthIndicator,
    private readonly redisHealthIndicator: RedisHealthIndicator,
    // private readonly memoryCheckService: MemoryHealthIndicator
  ) {}

  @Get('live')
  live() {
    return {
      message: 'ok',
    };
  }

  @Get('ready')
  @HealthCheck()
  readiness() {
    return this.healthCheckService.check([
      // () => this.memoryCheckService.checkHeap('memory_heap', '<Insert Memory threshold after deployment env finalised>'),
      () =>
        this.diskCheckService.checkStorage('storage', {
          path: './',
          thresholdPercent: 0.9,
        }),
      () => this.dbCheckService.pingCheck('database').withTimeout('1s'),
      () => this.redisHealthIndicator.isHealthy('redis'),
    ]);
  }
}
