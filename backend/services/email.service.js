const nodemailer = require("nodemailer");
const logger = require("../utils/logger");

/**
 * Email Service
 * Handles sending structured emails via SMTP.
 */
class EmailService {
  constructor() {
    const port = parseInt(process.env.SMTP_PORT) || 587;
    this.transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST || "smtp-mail.outlook.com",
      port: port,
      secure: port === 465, // true for port 465, false for other ports
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
      tls: {
        // Do not fail on invalid certificates (common with self-signed certs)
        rejectUnauthorized: false,
      },
      connectionTimeout: 10000, // 10 seconds
      greetingTimeout: 10000,
    });

    // Verify connection on startup
    this.transporter.verify((error) => {
      if (error) {
        logger.error(`SMTP Connection Error: ${error.message}`);
      } else {
        logger.info("SMTP Server is ready to take our messages");
      }
    });
  }

  /**
   * Sends a lead notification email to all configured recipients.
   * @param {Object} leadData The submitted form data
   */
  async sendLeadNotification(leadData) {
    const recipients = process.env.NOTIFICATION_EMAILS;
    if (!recipients) {
      logger.warn("No NOTIFICATION_EMAILS defined in .env. Skipping email.");
      return;
    }

    const mailOptions = {
      from: `"Fairdirection Lead Manager" <${process.env.SMTP_USER}>`,
      to: recipients,
      subject: `🚀 New Lead: ${leadData.name} (${leadData.provider})`,
      html: `
        <!DOCTYPE html>
        <html>
        <head>
          <meta charset="utf-8">
          <meta name="viewport" content="width=device-width, initial-scale=1.0">
          <style>
            body { font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; line-height: 1.6; color: #334155; margin: 0; padding: 0; background-color: #f8fafc; }
            .container { max-width: 600px; margin: 20px auto; background: #ffffff; border-radius: 12px; overflow: hidden; box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06); border: 1px solid #e2e8f0; }
            .header { background: linear-gradient(135deg, #1e293b 0%, #334155 100%); color: #ffffff; padding: 32px 24px; text-align: center; }
            .header h1 { margin: 0; font-size: 24px; font-weight: 700; letter-spacing: -0.025em; }
            .content { padding: 32px 24px; }
            .lead-card { background: #f1f5f9; border-radius: 8px; padding: 24px; margin-bottom: 24px; border: 1px solid #e2e8f0; }
            .detail-group { margin-bottom: 16px; border-bottom: 1px solid #e2e8f0; padding-bottom: 8px; }
            .detail-group:last-child { margin-bottom: 0; border-bottom: none; }
            .label { font-size: 12px; text-transform: uppercase; color: #64748b; font-weight: 700; letter-spacing: 0.05em; display: block; margin-bottom: 4px; }
            .value { font-size: 16px; color: #1e293b; font-weight: 500; }
            .btn-container { text-align: center; margin-top: 32px; }
            .btn { background-color: #3b82f6; color: #ffffff !important; padding: 12px 32px; border-radius: 6px; text-decoration: none; font-weight: 600; font-size: 16px; display: inline-block; transition: background-color 0.2s; }
            .footer { background: #f8fafc; padding: 24px; text-align: center; border-top: 1px solid #e2e8f0; }
            .footer p { margin: 0; font-size: 13px; color: #94a3b8; }
            .badge { display: inline-block; padding: 4px 8px; background: #dcfce7; color: #166534; border-radius: 4px; font-size: 12px; font-weight: 600; margin-left: 8px; vertical-align: middle; }
          </style>
        </head>
        <body>
          <div class="container">
            <div class="header">
              <h1>Fairdirection Leads</h1>
            </div>
            <div class="content">
              <h2 style="margin-top: 0; color: #1e293b; font-size: 20px;">New Lead Captured!</h2>
              <p style="margin-bottom: 24px; color: #64748b;">A new prospective lead has just been recorded in the system.</p>
              
              <div class="lead-card">
                <div class="detail-group">
                  <span class="label">Full Name</span>
                  <span class="value">${leadData.name}</span>
                </div>
                <div class="detail-group">
                  <span class="label">Traffic Source</span>
                  <span class="value">${leadData.provider}<span class="badge">Verified</span></span>
                </div>
                <div class="detail-group">
                  <span class="label">Capture Date</span>
                  <span class="value">${new Date(leadData.createdAt).toLocaleString('en-US', { day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' })}</span>
                </div>
              </div>

              <div class="btn-container">
                <a href="https://madinetmasr-group.com/dashboard/" class="btn">View Lead Details</a>
              </div>
            </div>
            <div class="footer">
              <p>© ${new Date().getFullYear()} Fairdirection Real Estate Manager</p>
              <p style="margin-top: 8px;">Automated notification. Please do not reply.</p>
            </div>
          </div>
        </body>
        </html>
      `,
    };

    try {
      const info = await this.transporter.sendMail(mailOptions);
      logger.info(`Lead notification email sent: ${info.messageId}`);
    } catch (error) {
      logger.error(`Failed to send lead notification: ${error.message}`);
    }
  }
}

module.exports = new EmailService();
