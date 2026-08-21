import type { Metadata } from "next";
import Link from "next/link";
import { RotateCcw, Clock, CheckCircle, XCircle, AlertCircle, Phone, Mail } from "lucide-react";

export const metadata: Metadata = {
  title: "Returns Policy | DrinksArena",
  description:
    "Understand DrinksArena's returns and refund policy. Learn how to return products and get refunds for your orders.",
};

const sections = [
  {
    icon: CheckCircle,
    title: "Eligible Returns",
    color: "text-emerald-600",
    bg: "bg-emerald-50",
    items: [
      "Damaged or broken items received on delivery",
      "Wrong product delivered (different from what was ordered)",
      "Sealed products that are clearly defective",
      "Missing items from a confirmed order",
    ],
  },
  {
    icon: XCircle,
    title: "Non-Returnable Items",
    color: "text-red-500",
    bg: "bg-red-50",
    items: [
      "Opened or partially consumed alcoholic products",
      "Items damaged due to customer mishandling",
      "Products without original packaging or seals broken by customer",
      "Orders placed under incorrect address provided by customer",
      "Change of mind after product has been delivered",
    ],
  },
];

export default function ReturnsPage() {
  return (
    <div className="min-h-screen bg-[#F4F7F4]">
      {/* Hero */}
      <div className="bg-gradient-to-br from-[rgb(var(--brand-primary))] via-[rgb(var(--brand-dark))] to-[#3a0520] py-20 px-4 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 pointer-events-none"
          style={{ backgroundImage: "radial-gradient(circle at 20% 50%, white 1px, transparent 1px), radial-gradient(circle at 80% 20%, white 1px, transparent 1px)", backgroundSize: "60px 60px" }}
        />
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-white/10 backdrop-blur mb-6 border border-white/20">
            <RotateCcw size={32} className="text-white" />
          </div>
          <h1 className="text-4xl md:text-5xl font-black text-white mb-4 tracking-tight">
            Returns Policy
          </h1>
          <p className="text-white/70 text-lg max-w-xl mx-auto">
            We want you to be completely satisfied with every order. Here's everything you need to know about our returns process.
          </p>
          <p className="text-white/40 text-sm mt-4">Last updated: June 2025</p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-16 space-y-12">

        {/* Quick info banner */}
        <div className="flex items-start gap-4 bg-amber-50 border border-amber-200 rounded-2xl p-5">
          <AlertCircle className="text-amber-500 flex-shrink-0 mt-0.5" size={22} />
          <div>
            <p className="font-bold text-amber-800 text-sm">Important — Nigerian Alcohol Regulations</p>
            <p className="text-amber-700 text-sm mt-1 leading-relaxed">
              Due to regulatory requirements governing the sale and return of alcoholic beverages in Nigeria, all return requests must be made within <strong>24 hours</strong> of delivery. Please inspect your order immediately upon receipt.
            </p>
          </div>
        </div>

        {/* Timeline */}
        <section>
          <h2 className="text-2xl font-bold text-[#1A1A1A] mb-6">Returns Timeline</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {[
              { step: "1", time: "Within 24 hrs", label: "Report the Issue", desc: "Contact us immediately after delivery" },
              { step: "2", time: "24–48 hrs", label: "Review & Approval", desc: "Our team verifies your claim with photos" },
              { step: "3", time: "3–5 Business Days", label: "Refund Processed", desc: "Credit issued to your original payment method" },
            ].map((item) => (
              <div key={item.step} className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 relative overflow-hidden">
                <div className="absolute top-4 right-4 w-8 h-8 rounded-full bg-[rgb(var(--brand-primary))]/10 flex items-center justify-center">
                  <span className="text-[rgb(var(--brand-primary))] font-black text-sm">{item.step}</span>
                </div>
                <Clock size={20} className="text-[rgb(var(--brand-primary))] mb-3" />
                <p className="text-xs font-bold text-[rgb(var(--accent))] uppercase tracking-wider mb-1">{item.time}</p>
                <p className="font-bold text-[#1A1A1A] text-sm mb-1">{item.label}</p>
                <p className="text-gray-500 text-xs leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Eligible / Non-Returnable */}
        <div className="grid md:grid-cols-2 gap-6">
          {sections.map((sec) => (
            <section key={sec.title} className={`${sec.bg} rounded-2xl p-6 border border-gray-100`}>
              <div className="flex items-center gap-3 mb-5">
                <sec.icon size={22} className={sec.color} />
                <h2 className="text-lg font-bold text-[#1A1A1A]">{sec.title}</h2>
              </div>
              <ul className="space-y-3">
                {sec.items.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-gray-700 leading-relaxed">
                    <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-gray-400 flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>

        {/* How to Return */}
        <section className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100">
          <h2 className="text-2xl font-bold text-[#1A1A1A] mb-6">How to Initiate a Return</h2>
          <ol className="space-y-5">
            {[
              {
                n: "1",
                title: "Contact Our Support Team",
                desc: "Reach out via WhatsApp, email or our Contact page within 24 hours of delivery. Provide your order number and a brief description of the issue.",
              },
              {
                n: "2",
                title: "Submit Evidence",
                desc: "Share clear photos or a short video of the damaged, incorrect, or defective item(s). This helps us expedite the review process.",
              },
              {
                n: "3",
                title: "Await Confirmation",
                desc: "Our team will review your submission within 24–48 hours and confirm whether your return has been approved.",
              },
              {
                n: "4",
                title: "Product Collection (if applicable)",
                desc: "For eligible physical returns, our logistics partner will arrange a collection at no cost to you. Please retain original packaging.",
              },
              {
                n: "5",
                title: "Receive Your Refund",
                desc: "Once the return is verified, your refund will be issued within 3–5 business days to your original payment method or as DrinksArena store credit.",
              },
            ].map((step) => (
              <li key={step.n} className="flex gap-4">
                <div className="w-8 h-8 rounded-full bg-[rgb(var(--brand-primary))] flex items-center justify-center text-white font-black text-sm flex-shrink-0 mt-0.5">
                  {step.n}
                </div>
                <div>
                  <p className="font-bold text-[#1A1A1A] text-sm">{step.title}</p>
                  <p className="text-gray-600 text-sm mt-1 leading-relaxed">{step.desc}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        {/* Refund methods */}
        <section>
          <h2 className="text-2xl font-bold text-[#1A1A1A] mb-6">Refund Methods</h2>
          <div className="grid sm:grid-cols-2 gap-4">
            {[
              { label: "Original Payment Method", desc: "Card payments are reversed to the same card used. Bank transfers are credited back within 3–5 business days." },
              { label: "DrinksArena Store Credit", desc: "Instant credit to your account wallet. Use on your next order with no minimum spend requirement." },
            ].map((m) => (
              <div key={m.label} className="bg-white border border-gray-100 rounded-2xl p-5 shadow-sm">
                <p className="font-bold text-[rgb(var(--brand-primary))] text-sm mb-2">{m.label}</p>
                <p className="text-gray-600 text-sm leading-relaxed">{m.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Contact CTA */}
        <section className="bg-gradient-to-r from-[rgb(var(--brand-primary))] to-[rgb(var(--brand-dark))] rounded-2xl p-8 text-center text-white">
          <h2 className="text-xl font-bold mb-2">Need Help With a Return?</h2>
          <p className="text-white/70 text-sm mb-6">Our support team is available 7 days a week to assist you.</p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a href="tel:+2348000000000" className="flex items-center gap-2 bg-white/10 hover:bg-white/20 border border-white/20 text-white text-sm font-semibold px-5 py-2.5 rounded-full transition-all">
              <Phone size={16} /> Call Us
            </a>
            <Link href="/contact" className="flex items-center gap-2 bg-[rgb(var(--accent))] hover:bg-[rgb(var(--accent-dark))] text-white text-sm font-semibold px-5 py-2.5 rounded-full transition-all">
              <Mail size={16} /> Contact Form
            </Link>
          </div>
        </section>

      </div>
    </div>
  );
}
