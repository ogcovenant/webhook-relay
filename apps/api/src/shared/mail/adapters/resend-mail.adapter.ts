import { Injectable, Logger } from '@nestjs/common';
import { Resend } from 'resend';
import { AppConfigService } from '../../../config/config.service.js';
import { MailOptions } from '../mail.interface.js';

export const RESEND_CLIENT = Symbol('RESEND_CLIENT_KEY');

@Injectable()
export class ResendMailAdapter {
  private resend;

  constructor(
    private readonly appConfigService: AppConfigService,
    private readonly logger: Logger,
  ) {
    this.resend = new Resend(this.appConfigService.resend.apiKey);
  }

  async sendEmail({ from, to, subject, html, attachments }: MailOptions) {
    try {
      const { data, error } = await this.resend.emails.send({
        from,
        to,
        subject,
        html,
        attachments,
      });

      if (error) {
        throw error;
      }

      this.logger.log('[RESEND]: Mail Sent Successfully', data);
      return 'Mail sent successfully';
    } catch (error) {
      this.logger.error('[RESEND]: Error Sending Mail', error);
    }
  }
}
