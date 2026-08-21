import type { Metadata } from "next";
import Link from "next/link";
import { Shield, Eye, Lock, Database, Share2, UserCheck, Globe, Mail, Phone } from "lucide-react";

export const metadata: Metadata = {
  title: "Privacy Policy | DrinksArena",
  description:
    "Read DrinksArena's Privacy Policy to understand how we collect, use, and protect your personal data.",
};

const sections = [
  {
    id: "information-we-collect",
    icon: Database,
    title: "Information We Collect",
    content: [
      {
        subtitle: "Information You Provide",
        body: "When you create an account, place an order, or contact us, we collect information such as your full name, email address, phone number, delivery address, and date of birth (for age verification purposes as required by law).",
      },
      {
        subtitle: "Payment Information",
        body: "Payment details such as card numbers are processed exclusively by our PCI-DSS compliant payment partners (Paystack, Flutterwave). DrinksArena never stores your full card details on our servers.",
      },
      {
        subtitle: "Usage Data",
        body: "We automatically collect information about how you interact with our website including your IP address, browser type, pages visited, search queries, and time spent on each page. This helps us improve our service.",
      },
    ],
  },
  {
    id: "how-we-use-data",
    icon: Eye,
    title: "How We Use Your Data",
    content: [
      {
        subtitle: "Order Fulfilment",
        body: "Your name, phone number and delivery address are shared with our logistics partners solely to fulfil and deliver your orders.",
      },
      {
        subtitle: "Account Management",
        body: "We use your email and phone number to send order confirmations, delivery updates, and account notifications. You may opt out of promotional messages at any time.",
      },
      {
        subtitle: "Personalisation",
        body: "We analyse your browsing and purchase history to recommend products you may like and to personalise your shopping experience.",
      },
      {
        subtitle: "Legal Compliance",
        body: "We are required to collect and retain certain data including age verification records in compliance with Nigerian alcohol regulations and general commercial law.",
      },
    ],
  },
  {
    id: "data-sharing",
    icon: Share2,
    title: "Data Sharing & Third Parties",
    content: [
      {
        subtitle: "Logistics Partners",
        body: "We share your name, address, and phone number with delivery partners to fulfil your orders. They are contractually bound not to use this data for any other purpose.",
      },
      {
        subtitle: "Payment Processors",
        body: "Paystack and Flutterwave receive your payment details to process transactions. Their own privacy policies govern the use of that data.",
      },
      {
        subtitle: "Analytics Tools",
        body: "We use Google Analytics and similar tools to understand website traffic. These tools may set cookies on your device. No personally identifiable information is shared with analytics providers.",
      },
      {
        subtitle: "No Data Sales",
        body: "DrinksArena does not sell, rent, or trade your personal information to any third party for their own marketing purposes.",
      },
    ],
  },
  {
    id: "data-security",
    icon: Lock,
    title: "Data Security",
    content: [
      {
        subtitle: "Encryption",
        body: "All data transmitted between your browser and our servers is encrypted using TLS (HTTPS). Sensitive data at rest is encrypted using AES-256.",
      },
      {
        subtitle: "Access Controls",
        body: "Only authorised DrinksArena personnel with a legitimate business need can access your personal data. All access is logged and audited.",
      },
      {
        subtitle: "Breach Notification",
        body: "In the unlikely event of a data breach that affects your personal information, we will notify you within 72 hours of becoming aware, as required by applicable law.",
      },
    ],
  },
  {
    id: "your-rights",
    icon: UserCheck,
    title: "Your Rights",
    content: [
      {
        subtitle: "Access & Portability",
        body: "You may request a copy of all personal data we hold about you at any time by contacting privacy@drinksarena.ng.",
      },
      {
        subtitle: "Correction",
        body: "If any of your personal information is inaccurate or incomplete, you can update it directly in your account settings or by contacting our support team.",
      },
      {
        subtitle: "Deletion",
        body: 'You may request deletion of your account and associated personal data. Note that we may be required to retain certain records (e.g. order history for tax and regulatory purposes) for a minimum period even after account closure.',
      },
      {
        subtitle: "Opt-Out",
        body: "You can unsubscribe from marketing emails at any time using the unsubscribe link in any email, or by updating your notification preferences in your account settings.",
      },
    ],
  },
  {
    id: "cookies",
    icon: Globe,
    title: "Cookies",
    content: [
      {
        subtitle: "Essential Cookies",
        body: "Required for the website to function correctly (e.g. keeping you logged in, maintaining your cart). These cannot be disabled.",
      },
      {
        subtitle: "Analytics Cookies",
        body: "Help us understand how visitors use the site. You can opt out via your browser settings or by using our cookie preferences centre.",
      },
      {
        subtitle: "Marketing Cookies",
        body: "Used to show you relevant advertisements on third-party platforms. You can opt out at any time through your account settings.",
      },
    ],
  },
];

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-[#F4F7F4]">
      {/* Hero */}
      <div className="bg-gradient-to-br from-slate-800 via-slate-900 to-slate-950 py-20 px-4 relative overflow-hidden">
        <div
          className="absolute inset-0 opacity-10 pointer-events-none"
          style={{
            backgroundImage:
              "linear-gradient(45deg, rgba(255,255,255,0.05) 25%, transparent 25%), linear-gradient(-45deg, rgba(255,255,255,0.05) 25%, transparent 25%)",
            backgroundSize: "40px 40px",
          }}
        />
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-white/10 backdrop-blur mb-6 border border-white/20">
            <Shield size={32} className="text-white" />
          </div>
          <h1 className="text-4xl md:text-5xl font-black text-white mb-4 tracking-tight">
            Privacy Policy
          </h1>
          <p className="text-white/70 text-lg max-w-xl mx-auto">
            Your privacy matters to us. This policy explains what data we collect, why we collect it, and how we keep it safe.
          </p>
          <p className="text-white/40 text-sm mt-4">Last updated: June 2025 &nbsp;·&nbsp; Effective: June 2025</p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-16">

        {/* Quick nav */}
        <nav className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 mb-12">
          <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-4">Jump to Section</p>
          <div className="flex flex-wrap gap-2">
            {sections.map((sec) => (
              <a
                key={sec.id}
                href={`#${sec.id}`}
                className="text-xs font-semibold px-3 py-1.5 rounded-full bg-[rgb(var(--brand-primary))]/8 text-[rgb(var(--brand-primary))] hover:bg-[rgb(var(--brand-primary))] hover:text-white transition-all"
              >
                {sec.title}
              </a>
            ))}
          </div>
        </nav>

        {/* Intro */}
        <div className="bg-blue-50 border border-blue-100 rounded-2xl p-6 mb-12 flex gap-4">
          <Shield size={22} className="text-blue-600 flex-shrink-0 mt-0.5" />
          <div>
            <p className="font-bold text-blue-900 text-sm mb-1">Our Commitment</p>
            <p className="text-blue-800 text-sm leading-relaxed">
              DrinksArena ("we", "us", "our") is committed to protecting your personal information. This Privacy Policy applies to all users of our website and mobile application. By using our services, you agree to the practices described herein. If you disagree, please do not use our services.
            </p>
          </div>
        </div>

        {/* Sections */}
        <div className="space-y-10">
          {sections.map((sec) => (
            <section key={sec.id} id={sec.id} className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100 scroll-mt-24">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-xl bg-[rgb(var(--brand-primary))]/10 flex items-center justify-center">
                  <sec.icon size={20} className="text-[rgb(var(--brand-primary))]" />
                </div>
                <h2 className="text-xl font-bold text-[#1A1A1A]">{sec.title}</h2>
              </div>
              <div className="space-y-5">
                {sec.content.map((item) => (
                  <div key={item.subtitle} className="border-l-2 border-[rgb(var(--brand-primary))]/20 pl-4">
                    <p className="font-bold text-[#1A1A1A] text-sm mb-1">{item.subtitle}</p>
                    <p className="text-gray-600 text-sm leading-relaxed">{item.body}</p>
                  </div>
                ))}
              </div>
            </section>
          ))}
        </div>

        {/* Contact */}
        <section className="mt-12 bg-gradient-to-r from-slate-800 to-slate-900 rounded-2xl p-8 text-center text-white">
          <h2 className="text-xl font-bold mb-2">Privacy Enquiries</h2>
          <p className="text-white/70 text-sm mb-6 max-w-md mx-auto">
            For any questions about this policy or to exercise your data rights, contact our Data Protection Officer.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="mailto:drinxarena@gmail.com"
              className="flex items-center gap-2 bg-white/10 hover:bg-white/20 border border-white/20 text-white text-sm font-semibold px-5 py-2.5 rounded-full transition-all"
            >
              <Mail size={16} /> drinxarena@gmail.com
            </a>
            <Link
              href="/contact"
              className="flex items-center gap-2 bg-[rgb(var(--accent))] hover:bg-[rgb(var(--accent-dark))] text-white text-sm font-semibold px-5 py-2.5 rounded-full transition-all"
            >
              <Phone size={16} /> Contact Support
            </Link>
          </div>
        </section>

      </div>
    </div>
  );
}
