import nodemailer from 'nodemailer';

type ApplicantEmailData = {
  applicantName: string;
  applicantEmail: string;
  applicationDate: string;
};

class MailService {
  private _transporter: nodemailer.Transporter;

  constructor() {
    this._transporter = nodemailer.createTransport({
      host: process.env['MAIL_HOST'],
      port: process.env['MAIL_PORT'] ? Number(process.env['MAIL_PORT']) : 587,
      auth: {
        user: process.env['MAIL_USER'],
        pass: process.env['MAIL_PASSWORD'],
      },
    });
  }

  async sendEmail(targetEmail: string, applicant: ApplicantEmailData) {
    const message = {
      from: process.env['MAIL_USER'],
      to: targetEmail,
      subject: 'New application for your job posting',
      text: `A candidate has submitted a new application.\n\nApplicant email: ${applicant.applicantEmail}\nApplicant name: ${applicant.applicantName}\nApplication date: ${applicant.applicationDate}`,
      html: `
        <h2>New Job Application</h2>
        <p>A candidate has submitted a new application.</p>
        <ul>
          <li><strong>Applicant email:</strong> ${applicant.applicantEmail}</li>
          <li><strong>Applicant name:</strong> ${applicant.applicantName}</li>
          <li><strong>Application date:</strong> ${applicant.applicationDate}</li>
        </ul>
      `,
    };

    try {
      const result = await this._transporter.sendMail(message);
      console.log('Email sent successfully:', result.messageId);
      return result;
    } catch (error) {
      console.error('Error sending email:', error);
      throw error;
    }
  }
}

export default MailService;
