require('dotenv').config();
const emailService = require('./services/email.service');

/**
 * Test Email Script
 * Use this to verify SMTP settings and the notification template.
 */
async function test() {
  console.log('--- Lead Notification Test ---');
  console.log('Sending test lead notification...');
  
  const testLeadData = {
    name: 'Sample Lead User',
    provider: 'Manual Test Script',
    createdAt: new Date()
  };

  try {
    await emailService.sendLeadNotification(testLeadData);
    console.log('✅ Test email sent successfully!');
    console.log('Check your inbox (NOTIFICATION_EMAILS in .env) to verify the template.');
    process.exit(0);
  } catch (err) {
    console.error('❌ Failed to send test email:', err.message);
    process.exit(1);
  }
}

test();
