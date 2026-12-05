import { Module } from '@nestjs/common';
import { AppConfigModule } from './config/config.module.js';
import { LoggerModule } from 'nestjs-pino';
import { AppConfigService } from './config/config.service.js';
import { randomUUID } from 'crypto';
import { DatabaseModule } from './shared/database/database.module.js';
import { HealthModule } from './modules/health/health.module.js';
import { UsersModule } from './modules/users/users.module.js';
import { AuthModule } from './modules/auth/auth.module.js';

@Module({
  imports: [
    AppConfigModule,
    LoggerModule.forRootAsync({
      inject: [AppConfigService],
      useFactory: (config: AppConfigService) => {
        const isDev = config.app.nodeEnv === 'development';

        return {
          pinoHttp: {
            genReqId: (req, res) => {
              const headerId = req.headers['x-request-id'];
              const requestId = Array.isArray(headerId)
                ? headerId[0]
                : headerId || randomUUID();

              res.setHeader('x-request-id', requestId);
              return requestId;
            },
            level: isDev ? 'debug' : 'info',
            transport: isDev
              ? {
                  target: 'pino-pretty',
                  options: {
                    colorize: true,
                    singleLine: true,
                  },
                }
              : undefined,
            redact: ['req.headers.authorization', 'req.headers.cookie'],
          },
        };
      },
    }),
    DatabaseModule,
    HealthModule,
    UsersModule,
    AuthModule,
  ],
})
export class AppModule {}
