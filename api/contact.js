const nodemailer = require('nodemailer');

const clean = (value, max) => String(value == null ? '' : value).trim().slice(0, max);
const oneLine = (value, max) => clean(value, max).replace(/[\r\n\t]+/g, ' ');

module.exports = async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ ok: false, error: 'Method not allowed' });
  }

  let origin;
  try {
    origin = new URL(req.headers.origin);
  } catch (error) {
    return res.status(403).json({ ok: false, error: 'Not allowed' });
  }
  if (!['http:', 'https:'].includes(origin.protocol) || origin.host !== req.headers.host) {
    return res.status(403).json({ ok: false, error: 'Not allowed' });
  }

  const body = req.body;
  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    return res.status(400).json({ ok: false, error: 'Invalid request' });
  }

  if (clean(body.website, 200)) return res.status(200).json({ ok: true });

  const name = oneLine(body.name, 100);
  const email = oneLine(body.email, 200);
  const topic = oneLine(body.topic, 100);
  const message = clean(body.message, 5000);

  if (!name || !/^[^\s@<>,;"]+@[^\s@<>,;"]+\.[^\s@<>,;"]+$/.test(email)) {
    return res.status(400).json({ ok: false, error: 'Please add your name and a valid email.' });
  }

  const user = process.env.ZOHO_EMAIL;
  const pass = process.env.ZOHO_APP_PASSWORD;
  if (!user || !pass) {
    console.error('Contact form: ZOHO_EMAIL or ZOHO_APP_PASSWORD is missing in Vercel.');
    return res.status(500).json({ ok: false, error: 'Email is not set up yet.' });
  }

  const mail = {
    from: { name: 'Soli Bee website', address: user },
    to: 'support@solibee.studio',
    replyTo: { name, address: email },
    subject: `New note from ${name}${topic ? `: ${topic}` : ''}`,
    text: `Name: ${name}\nEmail: ${email}\nTopic: ${topic || '-'}\n\n${message || '(no message)'}\n`
  };

  const hosts = process.env.SMTP_HOST ? [process.env.SMTP_HOST] : ['smtppro.zoho.com', 'smtp.zoho.com'];
  for (const host of hosts) {
    try {
      await nodemailer.createTransport({
        host,
        port: 465,
        secure: true,
        auth: { user, pass },
        connectionTimeout: 4000,
        greetingTimeout: 4000,
        socketTimeout: 5000
      }).sendMail(mail);
      return res.status(200).json({ ok: true });
    } catch (err) {
      console.error(`Contact form: ${host} failed.`, err.code || '', err.responseCode || '', err.message);
      if (err.code !== 'EAUTH') break;
    }
  }

  return res.status(502).json({ ok: false, error: 'The email could not be sent.' });
};
