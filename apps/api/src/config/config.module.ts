import { Global, Module } from '@nestjs/common';
import { ConfigModule } from "@nestjs/config"
import { rootConfig } from './config.factory.js';
import { EnvSchema } from './config.schema.js';
import * as z from 'zod'
import { AppConfigService } from './config.service.js';

@Global()
@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      load: [rootConfig],
      validate: (config) => {
        const parsed = EnvSchema.safeParse(config)

        if (!parsed.success) {
          console.log(
            'Invalid environment variables:\n',
            z.prettifyError(parsed.error),
          );

          throw new Error('Config Validation Error');
        }
        return parsed.data;

      }
    })
  ],
  providers: [AppConfigService],
  exports: [AppConfigService]
})
export class AppConfigModule { }
