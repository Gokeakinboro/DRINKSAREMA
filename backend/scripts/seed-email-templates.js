require("dotenv").config()
const { PrismaClient } = require("@prisma/client")
const { PrismaPg } = require("@prisma/adapter-pg")
const { Pool } = require("pg")

const pool = new Pool({ connectionString: process.env.DATABASE_URL || "postgresql://dauser:dapass2026@localhost:5432/drinks_arena" })
const adapter = new PrismaPg(pool)
const prisma = new PrismaClient({ adapter })

async function main() {
  const templates = [
    {
      key: "welcome",
      name: "Welcome Email",
      subject: "Welcome to DrinksArena!",
      html: `<!DOCTYPE html>
<html>
<head><meta charset="utf-8"><title>Welcome to DrinksArena</title></head>
<body style="margin:0;padding:0;background:#f9fafb;font-family:sans-serif">
  <div style="max-width:600px;margin:0 auto;background:#fff">
    <div style="background:#1A4731;padding:24px;text-align:center">
      <h1 style="color:#C9A227;margin:0;font-size:28px;font-weight:700;letter-spacing:-0.5px">DrinksArena</h1>
    </div>
    <div style="padding:32px 24px">
      <h2 style="color:#111827;margin-top:0">Welcome, {{name}}!</h2>
      <p style="color:#374151;line-height:1.6">Your account on DrinksArena has been created successfully. Nigeria's finest drinks are just a few clicks away.</p>
      <p style="color:#374151;line-height:1.6">Browse our collection of beers, wines, spirits and more — delivered fast across Lagos and Nigeria.</p>
      <p style="margin-top:24px">
        <a href="https://drinksarena.net" style="background:#1A4731;color:#C9A227;padding:12px 28px;border-radius:8px;text-decoration:none;font-weight:600;display:inline-block">Start Shopping</a>
      </p>
      <p style="margin-top:32px;padding-top:24px;border-top:1px solid #e5e7eb;font-size:12px;color:#6b7280">
        Questions? Contact us at <a href="mailto:admin@drinksarena.net" style="color:#1A4731">admin@drinksarena.net</a>
      </p>
    </div>
  </div>
</body>
</html>`
    },
    {
      key: "order_confirmation",
      name: "Order Confirmation",
      subject: "Order Confirmed — {{orderNumber}}",
      html: `<!DOCTYPE html>
<html>
<head><meta charset="utf-8"><title>Order Confirmed - DrinksArena</title></head>
<body style="margin:0;padding:0;background:#f9fafb;font-family:sans-serif">
  <div style="max-width:600px;margin:0 auto;background:#fff">
    <div style="background:#1A4731;padding:24px;text-align:center">
      <h1 style="color:#C9A227;margin:0;font-size:28px;font-weight:700;letter-spacing:-0.5px">DrinksArena</h1>
    </div>
    <div style="padding:32px 24px">
      <h2 style="color:#111827;margin-top:0">Order Confirmed!</h2>
      <p style="color:#374151;line-height:1.6">Hi {{buyerName}}, thank you for your order. We have received it and it is being processed.</p>
      <table style="width:100%;border-collapse:collapse;margin-top:16px">
        <tr><td style="padding:10px 12px;border:1px solid #e5e7eb;background:#f9fafb;font-weight:600;width:40%">Order Number</td><td style="padding:10px 12px;border:1px solid #e5e7eb">{{orderNumber}}</td></tr>
        <tr><td style="padding:10px 12px;border:1px solid #e5e7eb;background:#f9fafb;font-weight:600">Total</td><td style="padding:10px 12px;border:1px solid #e5e7eb">&#8358;{{total}}</td></tr>
      </table>
      <p style="margin-top:20px;padding:14px 16px;background:#ecfdf5;border-radius:8px;border-left:4px solid #10b981;color:#065f46;font-size:14px">
        We will notify you once your order is out for delivery.
      </p>
      <p style="margin-top:32px;padding-top:24px;border-top:1px solid #e5e7eb;font-size:12px;color:#6b7280">
        Questions? Contact us at <a href="mailto:admin@drinksarena.net" style="color:#1A4731">admin@drinksarena.net</a>
      </p>
    </div>
  </div>
</body>
</html>`
    }
  ]

  for (const t of templates) {
    await prisma.emailTemplate.upsert({
      where: { key: t.key },
      update: { name: t.name, subject: t.subject, html: t.html },
      create: t,
    })
    console.log("Seeded:", t.key)
  }
}

main().catch(e => { console.error(e); process.exit(1) }).finally(() => prisma.$disconnect())
