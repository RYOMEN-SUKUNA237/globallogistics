const { sendMail } = require('./server/utils/mailer');
require('dotenv').config({ path: '.env.local' });

async function testEmail() {
  console.log("Testing email with user:", process.env.SMTP_USER);
  const result = await sendMail({
    to: process.env.COMPANY_EMAIL || 'support@globalexpresslogistics.com', // sending to itself just to test
    subject: 'Test de configuration e-mail',
    html: '<h1>Succès !</h1><p>La configuration SMTP fonctionne parfaitement.</p>',
    text: 'Succès ! La configuration SMTP fonctionne parfaitement.'
  });
  console.log(result);
}

testEmail().catch(console.error);
