import { Inject, Injectable } from '@nestjs/common';
import { rootConfig } from './config.factory.js';
import { type ConfigType } from '@nestjs/config';

@Injectable()
export class AppConfigService {
  constructor(
    @Inject(rootConfig.KEY)
    private readonly config: ConfigType<typeof rootConfig>,
  ) {}

  get app() {
    return this.config.app;
  }

  get database() {
    return this.config.database;
  }

  get redis() {
    return this.config.redis;
  }

  get jwt() {
    return this.config.jwt;
  }

  get resend() {
    return this.config.resend;
  }
}
