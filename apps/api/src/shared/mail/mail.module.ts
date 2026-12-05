import { Logger, Module } from '@nestjs/common';
import { MailService } from './mail.service.js';
import {
  RESEND_MAIL_CLIENT,
  ResendMailAdapter,
} from './adapters/resend-mail.adapter.js';
import { AppConfigService } from '../../config/config.service.js';
import { ConsoleMailAdapter } from './adapters/console.adapter.js';

@Module({
  providers: [
    {
      provide: RESEND_MAIL_CLIENT,
      inject: [AppConfigService],
      useFactory: (config: AppConfigService) => {
        const logger = new Logger(MailModule.name);
        const mail = config.mail;

        switch (mail.provider) {
          case 'resend':
            return new ResendMailAdapter(mail.resendApiKey);
          default:
            return new ConsoleMailAdapter();
        }
      },
    },
    MailService,
  ],
  exports: [MailService],
})
export class MailModule {}
