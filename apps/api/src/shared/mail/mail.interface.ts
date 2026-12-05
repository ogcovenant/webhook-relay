export interface MailOptions {
  from: string;
  to: string;
  subject: string;
  html: string;
  attachments?: [
    {
      filename: string;
      content: Buffer;
    },
  ];
}

export interface MailAdapter {
  sendEmail({
    from,
    to,
    subject,
    html,
    attachments,
  }: MailOptions): Promise<string>;
}
