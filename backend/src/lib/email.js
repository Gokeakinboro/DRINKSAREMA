const nodemailer = require('nodemailer');

const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: Number(process.env.SMTP_PORT) || 587,
  auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS },
});

async function renderTemplate(key, vars) {
  try {
    const { prisma } = require('./prisma');
    const tpl = await prisma.emailTemplate.findUnique({ where: { key } });
    if (!tpl) return null;
    let subject = tpl.subject;
    let html = tpl.html;
    for (const [k, v] of Object.entries(vars)) {
      subject = subject.split(`{{${k}}}`).join(v);
      html = html.split(`{{${k}}}`).join(v);
    }
    return { subject, html };
  } catch { return null; }
}

async function sendOrderConfirmation(to, data) {
  const rendered = await renderTemplate('order_confirmation', {
    buyerName: data.buyerName,
    orderNumber: data.orderNumber,
    total: data.total,
    items: data.items,
  });

  const subject = rendered?.subject ?? `Order Confirmed — ${data.orderNumber}`;
  const html = rendered?.html ?? `
    <div style="font-family:sans-serif;max-width:600px;margin:0 auto">
      <div style="background:#1A4731;padding:24px;text-align:center">
        <h1 style="color:#C9A227;margin:0;font-size:24px">DrinksArena</h1>
      </div>
      <div style="padding:24px">
        <h2>Order Confirmed!</h2>
        <p>Hi ${data.buyerName}, your order <strong>${data.orderNumber}</strong> has been received and is being processed.</p>
        <p>Total: <strong>₦${data.total.toLocaleString()}</strong></p>
        <p style="margin-top:16px"><a href="https://drinksarena.net" style="background:#1A4731;color:#C9A227;padding:12px 24px;border-radius:8px;text-decoration:none;font-weight:600">Track Your Order</a></p>
      </div>
    </div>
  `;

  await transporter.sendMail({
    from: '"DrinksArena" <admin@drinksarena.net>',
    to,
    subject,
    html,
  });
}

async function sendWelcomeEmail(to, name) {
  const rendered = await renderTemplate('welcome', { name });

  const subject = rendered?.subject ?? 'Welcome to DrinksArena!';
  const html = rendered?.html ?? `
    <div style="font-family:sans-serif;max-width:600px;margin:0 auto">
      <div style="background:#1A4731;padding:24px;text-align:center">
        <h1 style="color:#C9A227;margin:0;font-size:24px">DrinksArena</h1>
      </div>
      <div style="padding:24px">
        <h2>Welcome, ${name}!</h2>
        <p>Your account on DrinksArena has been created. Shop Nigeria's finest drinks delivered to your door.</p>
        <p style="margin-top:16px"><a href="https://drinksarena.net" style="background:#1A4731;color:#C9A227;padding:12px 24px;border-radius:8px;text-decoration:none;font-weight:600">Start Shopping</a></p>
        <p style="margin-top:24px;font-size:12px;color:#6b7280">Questions? Contact us at <a href="mailto:admin@drinksarena.net" style="color:#1A4731">admin@drinksarena.net</a></p>
      </div>
    </div>
  `;

  await transporter.sendMail({
    from: '"DrinksArena" <admin@drinksarena.net>',
    to,
    subject,
    html,
  });
}

async function sendEmail(to, subject, html) {
  await transporter.sendMail({ from: '"DrinksArena" <admin@drinksarena.net>', to, subject, html });
}

module.exports = { sendOrderConfirmation, sendWelcomeEmail, sendEmail };
