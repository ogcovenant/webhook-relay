import { Module } from '@nestjs/common';
import { MailService } from './mail.service.js';
import {
  RESEND_CLIENT,
  ResendMailAdapter,
} from './adapters/resend-mail.adapter.js';

@Module({
  providers: [
    {
      provide: RESEND_CLIENT,
      useClass: ResendMailAdapter,
    },
    MailService,
  ],
  exports: [MailService],
})
export class MailModule {}
