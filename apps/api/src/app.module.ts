import { Module } from '@nestjs/common';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { AppConfigModule } from './config/config.module.js';
import { LoggerModule } from 'nestjs-pino';
import { AppConfigService } from './config/config.service.js';
import { randomUUID } from 'crypto';
import { DatabaseModule } from './database/database.module.js';
import { UserModule } from './user/user.module.js';
import { UsersModule } from './modules/users/users.module.js';

@Module({
  imports: [
    AppConfigModule,
    LoggerModule.forRootAsync({
      inject: [AppConfigService],
      useFactory: (config: AppConfigService) => {
        const isDev = config.app.nodeEnv === 'development'

        return {
          pinoHttp: {
            genReqId: (req, res) => {
              const headerId = req.headers['x-request-id']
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
          }
        }
      }

    }),
    DatabaseModule,
    UserModule,
    UsersModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule { }
