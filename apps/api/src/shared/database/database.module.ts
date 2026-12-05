import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AppConfigService } from '../../config/config.service.js';
import { createDataSourceOptions } from './database.options.js';

@Module({
  imports: [
    TypeOrmModule.forRootAsync({
      inject: [AppConfigService],
      useFactory: (configService: AppConfigService) => ({
        ...createDataSourceOptions(
          configService.database,
          configService.app.nodeEnv,
        ),
        autoLoadEntities: true,
        retryAttempts: 5,
        retryDelay: 3_000,
      }),
    }),
  ],
})
export class DatabaseModule {}
