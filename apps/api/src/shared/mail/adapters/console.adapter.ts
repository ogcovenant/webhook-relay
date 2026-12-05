import { Logger } from '@nestjs/common';
import { MailAdapter, MailOptions } from '../mail.interface.js';
import { randomUUID } from 'node:crypto';

export const CONSOLE_MAIL_CLIENT = Symbol('CONSOLE_CLIENT_KEY');

export class ConsoleMailAdapter implements MailAdapter {
  private logger = new Logger(ConsoleMailAdapter.name);

  constructor() {}

  async sendEmail({ from, to, subject, html, attachments }: MailOptions) {
    const messageId = randomUUID();
    const recipients = Array.isArray(to) ? to.join(', ') : to;

    this.logger.log(
      `[DEV MAIL] id=${messageId} from="${from}" to="${recipients}" subject="${subject}"`,
    );

    return 'Mail Sent Successfully';
  }
}
