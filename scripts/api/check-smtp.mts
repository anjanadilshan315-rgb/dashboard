import { isSmtpConfigured } from '../../src/server/api/config/env';
import { closeMailer, verifySmtp } from '../../src/server/api/config/mailer';

// Checks the connection and login without sending an e-mail.
try {
  if (!isSmtpConfigured) throw new Error('Set SMTP_HOST before checking SMTP.');
  await verifySmtp();
  console.info('SMTP connection, TLS and authentication succeeded. No e-mail was sent.');
} catch (error) {
  console.error('SMTP check failed:', error instanceof Error ? error.message : String(error));
  process.exitCode = 1;
} finally {
  closeMailer();
}
