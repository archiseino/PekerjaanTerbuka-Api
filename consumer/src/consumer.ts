import 'dotenv/config';
import amqplib from 'amqplib';
import ApplicationsRepository from '@/repository/applications.repository';
import MailService from '@/services/mail';

function buildAmqpUrl(): string {
  // AMQP_URL/RABBITMQ_URL can override all split variables when provided.
  const explicitUrl = process.env['AMQP_URL'] || process.env['RABBITMQ_URL'];
  if (explicitUrl) {
    return explicitUrl;
  }

  const host = process.env['RABBITMQ_HOST'] || 'localhost';
  const port = process.env['RABBITMQ_PORT'] || '5672';
  const user = process.env['RABBITMQ_USER'];
  const password = process.env['RABBITMQ_PASSWORD'];

  if (user && password) {
    return `amqp://${encodeURIComponent(user)}:${encodeURIComponent(password)}@${host}:${port}`;
  }

  return `amqp://${host}:${port}`;
}

const init = async () => {
  const url = buildAmqpUrl();
  const conn = await amqplib.connect(url);
  const channel = await conn.createChannel();
  const queue = 'applications:send_email';
  await channel.assertQueue(queue, { durable: true });
  channel.prefetch(1);

  const applicationsRepo = new ApplicationsRepository();
  const mailService = new MailService();

  channel.consume(queue, async (msg) => {
    if (!msg) {
      return;
    }

    try {
      console.log('Received message from queue:', msg.content.toString());
      const content = JSON.parse(msg.content.toString()) as
        | string
        | { application_id?: string; applicationId?: string; id?: string };
      const applicationId =
        typeof content === 'string'
          ? content
          : content.application_id || content.applicationId || content.id;

      if (!applicationId) {
        channel.ack(msg);
        return;
      }

      const application =
        await applicationsRepo.getApplicationById(applicationId);
      const owner =
        await applicationsRepo.getOwnerJobFromApplicationId(applicationId);

      await mailService.sendEmail(owner.owner_email, {
        applicantEmail: application.applicant_email,
        applicantName: application.applicant_name,
        applicationDate: new Date(application.created_at).toISOString(),
      });
    } catch (err) {
      console.error('Failed to process message:', err);
    } finally {
      // Ack to prevent poison messages from crashing/retrying forever.
      channel.ack(msg);
    }
  });
};

init().catch((err) => {
  console.error('Consumer failed', err);
  process.exit(1);
});
