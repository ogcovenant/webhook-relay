import { Logger } from '@nestjs/common';
import { Resend } from 'resend';
import { MailAdapter, MailOptions } from '../mail.interface.js';

export const RESEND_MAIL_CLIENT = Symbol('RESEND_CLIENT_KEY');

export class ResendMailAdapter implements MailAdapter {
  private logger = new Logger(ResendMailAdapter.name);
  private resend;

  constructor(private readonly resendApiKey: string) {
    this.resend = new Resend(this.resendApiKey);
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
    } catch (error) {
      this.logger.error('[RESEND]: Error Sending Mail', error);
    }

    return 'Mail sent Successfully';
  }
}
