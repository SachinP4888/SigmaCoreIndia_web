import nodemailer from 'nodemailer';

// Emails you about a new enquiry. Does nothing until SMTP_HOST and NOTIFY_EMAIL are set.
export async function notifyEnquiry(e) {
  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASSWORD, NOTIFY_EMAIL } = process.env;
  if (!SMTP_HOST || !NOTIFY_EMAIL) return;

  const port = Number(SMTP_PORT || 587);
  const mail = nodemailer.createTransport({
    host: SMTP_HOST,
    port,
    secure: port === 465,
    auth: SMTP_USER ? { user: SMTP_USER, pass: SMTP_PASSWORD } : undefined,
    connectionTimeout: 8000,
  });

  await mail.sendMail({
    from: SMTP_USER || NOTIFY_EMAIL,
    to: NOTIFY_EMAIL,
    replyTo: e.email,
    subject: 'New website enquiry',
    text: `Name: ${e.name}\nEmail: ${e.email}\nPhone: ${e.phone}\nSubject: ${e.subject}\n\n${e.message}`,
  });
}
