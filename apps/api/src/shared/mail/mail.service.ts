import { Injectable } from '@nestjs/common';
import { AppConfigService } from '../../config/config.service.js';
import { type MailAdapter } from './mail.interface.js';

@Injectable()
export class MailService {
  constructor(
    private readonly appConfig: AppConfigService,
    private readonly mailProvider: MailAdapter,
  ) {}
}
