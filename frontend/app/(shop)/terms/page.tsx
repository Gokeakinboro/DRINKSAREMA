import type { Metadata } from "next";
import Link from "next/link";
import { FileText, ShoppingCart, UserCheck, AlertTriangle, Scale, Ban, CreditCard, Truck, Mail } from "lucide-react";

export const metadata: Metadata = {
  title: "Terms & Conditions | DrinksArena",
  description:
    "Read DrinksArena's Terms and Conditions governing the use of our website and purchase of alcoholic beverages.",
};

const toc = [
  { id: "acceptance", label: "Acceptance of Terms" },
  { id: "eligibility", label: "Eligibility & Age Verification" },
  { id: "account", label: "Account Responsibilities" },
  { id: "orders", label: "Orders & Pricing" },
  { id: "delivery", label: "Delivery" },
  { id: "payment", label: "Payment" },
  { id: "prohibited", label: "Prohibited Conduct" },
  { id: "liability", label: "Limitation of Liability" },
  { id: "governing-law", label: "Governing Law" },
  { id: "changes", label: "Changes to Terms" },
];

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-[#F4F7F4]">
      {/* Hero */}
      <div className="bg-gradient-to-br from-[rgb(var(--brand-primary))] via-[#5a0b2e] to-[#2d0517] py-20 px-4 relative overflow-hidden">
        <div
          className="absolute inset-0 opacity-[0.07] pointer-events-none"
          style={{
            backgroundImage:
              "repeating-linear-gradient(0deg, white 0px, white 1px, transparent 1px, transparent 40px), repeating-linear-gradient(90deg, white 0px, white 1px, transparent 1px, transparent 40px)",
          }}
        />
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-white/10 backdrop-blur mb-6 border border-white/20">
            <FileText size={32} className="text-white" />
          </div>
          <h1 className="text-4xl md:text-5xl font-black text-white mb-4 tracking-tight">
            Terms &amp; Conditions
          </h1>
          <p className="text-white/70 text-lg max-w-xl mx-auto">
            Please read these terms carefully before using DrinksArena. By accessing our platform, you agree to be bound by them.
          </p>
          <p className="text-white/40 text-sm mt-4">Last updated: June 2025 &nbsp;·&nbsp; Effective: June 2025</p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-16">

        {/* Table of Contents */}
        <nav className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 mb-12">
          <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-4">Table of Contents</p>
          <ol className="grid sm:grid-cols-2 gap-x-6 gap-y-2">
            {toc.map((item, idx) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  className="flex items-center gap-2 text-sm font-medium text-gray-600 hover:text-[rgb(var(--brand-primary))] transition-colors group"
                >
                  <span className="text-xs text-[rgb(var(--accent))] font-bold w-5">{idx + 1}.</span>
                  <span className="group-hover:underline">{item.label}</span>
                </a>
              </li>
            ))}
          </ol>
        </nav>

        {/* Warning banner */}
        <div className="flex items-start gap-4 bg-amber-50 border border-amber-200 rounded-2xl p-5 mb-12">
          <AlertTriangle className="text-amber-500 flex-shrink-0 mt-0.5" size={22} />
          <div>
            <p className="font-bold text-amber-800 text-sm">18+ Only — Sale of Alcohol to Minors is Illegal</p>
            <p className="text-amber-700 text-sm mt-1 leading-relaxed">
              DrinksArena strictly complies with Nigerian laws prohibiting the sale of alcoholic beverages to persons under 18 years of age. By using this platform, you confirm that you are at least 18 years old.
            </p>
          </div>
        </div>

        {/* Sections */}
        <div className="space-y-8">

          <section id="acceptance" className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100 scroll-mt-24">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-10 h-10 rounded-xl bg-[rgb(var(--brand-primary))]/10 flex items-center justify-center">
                <FileText size={20} className="text-[rgb(var(--brand-primary))]" />
              </div>
              <h2 className="text-xl font-bold text-[#1A1A1A]">1. Acceptance of Terms</h2>
            </div>
            <div className="space-y-3 text-gray-600 text-sm leading-relaxed">
              <p>By accessing, browsing, or purchasing from the DrinksArena website or mobile application (collectively, the "Platform"), you agree to be legally bound by these Terms and Conditions and our Privacy Policy, which are incorporated herein by reference.</p>
              <p>If you do not agree with any part of these terms, you must not use our Platform. DrinksArena reserves the right to modify these terms at any time. Continued use of the Platform after changes are posted constitutes your acceptance of the revised terms.</p>
            </div>
          </section>

          <section id="eligibility" className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100 scroll-mt-24">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-10 h-10 rounded-xl bg-[rgb(var(--brand-primary))]/10 flex items-center justify-center">
                <UserCheck size={20} className="text-[rgb(var(--brand-primary))]" />
              </div>
              <h2 className="text-xl font-bold text-[#1A1A1A]">2. Eligibility &amp; Age Verification</h2>
            </div>
            <div className="space-y-3 text-gray-600 text-sm leading-relaxed">
              <p>You must be <strong>18 years of age or older</strong> to purchase alcoholic products on this Platform. By completing any purchase, you confirm your eligibility.</p>
              <p>DrinksArena may require you to verify your age before processing an order. Our delivery partners are instructed to verify the age of recipients at the point of delivery. Failure to provide valid identification will result in the order not being delivered and a restocking fee may apply.</p>
              <p>It is a criminal offence to purchase alcohol for the purpose of supplying it to a minor. DrinksArena will cooperate fully with law enforcement in any such investigation.</p>
            </div>
          </section>

          <section id="account" className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100 scroll-mt-24">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-10 h-10 rounded-xl bg-[rgb(var(--brand-primary))]/10 flex items-center justify-center">
                <UserCheck size={20} className="text-[rgb(var(--brand-primary))]" />
              </div>
              <h2 className="text-xl font-bold text-[#1A1A1A]">3. Account Responsibilities</h2>
            </div>
            <ul className="space-y-3 text-gray-600 text-sm leading-relaxed">
              {[
                "You are responsible for maintaining the confidentiality of your account credentials.",
                "You must notify us immediately of any unauthorised use of your account.",
                "You may not create more than one account per person. Duplicate accounts may be suspended.",
                "All information provided during registration must be accurate and kept up to date.",
                "DrinksArena reserves the right to suspend or terminate accounts that violate these terms.",
              ].map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[rgb(var(--brand-primary))]/60 flex-shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
          </section>

          <section id="orders" className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100 scroll-mt-24">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-10 h-10 rounded-xl bg-[rgb(var(--brand-primary))]/10 flex items-center justify-center">
                <ShoppingCart size={20} className="text-[rgb(var(--brand-primary))]" />
              </div>
              <h2 className="text-xl font-bold text-[#1A1A1A]">4. Orders &amp; Pricing</h2>
            </div>
            <div className="space-y-3 text-gray-600 text-sm leading-relaxed">
              <p>All prices displayed on the Platform are in Nigerian Naira (₦) and are inclusive of applicable VAT unless stated otherwise. Prices are subject to change without notice.</p>
              <p>Placing an item in your cart does not guarantee price or availability. A contract of sale is formed only when we send you an order confirmation email.</p>
              <p>We reserve the right to cancel any order where a pricing error has occurred. In such cases, you will be notified promptly and a full refund issued within 3–5 business days.</p>
              <p>Bulk or commercial orders may be subject to additional terms. Please contact our sales team for orders exceeding 50 units.</p>
            </div>
          </section>

          <section id="delivery" className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100 scroll-mt-24">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-10 h-10 rounded-xl bg-[rgb(var(--brand-primary))]/10 flex items-center justify-center">
                <Truck size={20} className="text-[rgb(var(--brand-primary))]" />
              </div>
              <h2 className="text-xl font-bold text-[#1A1A1A]">5. Delivery</h2>
            </div>
            <div className="space-y-3 text-gray-600 text-sm leading-relaxed">
              <p>We currently deliver to select cities in Nigeria. Delivery timelines and fees vary by location and are displayed at checkout before payment is taken.</p>
              <p>Estimated delivery times are indicative and not guaranteed. DrinksArena is not liable for delays caused by force majeure events, logistics partner issues, or incorrect address information.</p>
              <p>Risk of loss and title for products passes to you upon delivery to the address specified in your order. Ensure someone aged 18+ is available to receive and sign for the delivery.</p>
              <p>For full delivery information, please visit our <Link href="/delivery" className="text-[rgb(var(--brand-primary))] font-semibold hover:underline">Delivery Information</Link> page.</p>
            </div>
          </section>

          <section id="payment" className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100 scroll-mt-24">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-10 h-10 rounded-xl bg-[rgb(var(--brand-primary))]/10 flex items-center justify-center">
                <CreditCard size={20} className="text-[rgb(var(--brand-primary))]" />
              </div>
              <h2 className="text-xl font-bold text-[#1A1A1A]">6. Payment</h2>
            </div>
            <div className="space-y-3 text-gray-600 text-sm leading-relaxed">
              <p>We accept payment by debit card, credit card, and bank transfer via our secure payment processors. Cash on delivery may be available in select areas.</p>
              <p>By providing payment information, you represent that you are authorised to use the payment method and authorise DrinksArena to charge the full order amount.</p>
              <p>All transactions are processed in Nigerian Naira (₦). Foreign cards may incur currency conversion fees from your card provider.</p>
            </div>
          </section>

          <section id="prohibited" className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100 scroll-mt-24">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-10 h-10 rounded-xl bg-red-50 flex items-center justify-center">
                <Ban size={20} className="text-red-500" />
              </div>
              <h2 className="text-xl font-bold text-[#1A1A1A]">7. Prohibited Conduct</h2>
            </div>
            <ul className="space-y-3 text-gray-600 text-sm leading-relaxed">
              {[
                "Purchasing alcohol on behalf of or for supply to anyone under 18 years of age.",
                "Using the Platform for any unlawful purpose or in violation of any applicable regulations.",
                "Attempting to gain unauthorised access to any part of the Platform or its underlying systems.",
                "Submitting false, misleading, or fraudulent orders.",
                "Engaging in any conduct that disrupts or interferes with the operation of the Platform.",
                "Reverse engineering, decompiling, or attempting to extract source code from the Platform.",
              ].map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-red-400 flex-shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
          </section>

          <section id="liability" className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100 scroll-mt-24">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-10 h-10 rounded-xl bg-[rgb(var(--brand-primary))]/10 flex items-center justify-center">
                <Scale size={20} className="text-[rgb(var(--brand-primary))]" />
              </div>
              <h2 className="text-xl font-bold text-[#1A1A1A]">8. Limitation of Liability</h2>
            </div>
            <div className="space-y-3 text-gray-600 text-sm leading-relaxed">
              <p>To the maximum extent permitted by law, DrinksArena shall not be liable for any indirect, incidental, special, consequential, or punitive damages arising out of your use of the Platform.</p>
              <p>Our total liability to you for any claim shall not exceed the value of the order to which the claim relates.</p>
              <p>Nothing in these terms limits our liability for death or personal injury caused by our negligence, fraud, or any other liability that cannot be excluded by law.</p>
            </div>
          </section>

          <section id="governing-law" className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100 scroll-mt-24">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-10 h-10 rounded-xl bg-[rgb(var(--brand-primary))]/10 flex items-center justify-center">
                <Scale size={20} className="text-[rgb(var(--brand-primary))]" />
              </div>
              <h2 className="text-xl font-bold text-[#1A1A1A]">9. Governing Law</h2>
            </div>
            <div className="space-y-3 text-gray-600 text-sm leading-relaxed">
              <p>These Terms and Conditions shall be governed by and construed in accordance with the laws of the Federal Republic of Nigeria.</p>
              <p>Any dispute arising out of or relating to these terms shall be subject to the exclusive jurisdiction of the courts of Lagos State, Nigeria.</p>
            </div>
          </section>

          <section id="changes" className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100 scroll-mt-24">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-10 h-10 rounded-xl bg-[rgb(var(--brand-primary))]/10 flex items-center justify-center">
                <FileText size={20} className="text-[rgb(var(--brand-primary))]" />
              </div>
              <h2 className="text-xl font-bold text-[#1A1A1A]">10. Changes to Terms</h2>
            </div>
            <div className="space-y-3 text-gray-600 text-sm leading-relaxed">
              <p>We reserve the right to update or modify these Terms and Conditions at any time. When changes are made, the "Last updated" date at the top of this page will be revised.</p>
              <p>For material changes, we will notify registered users via email. Your continued use of the Platform constitutes acceptance of the revised terms.</p>
            </div>
          </section>

        </div>

        {/* Footer CTA */}
        <section className="mt-12 bg-gradient-to-r from-[rgb(var(--brand-primary))] to-[rgb(var(--brand-dark))] rounded-2xl p-8 text-center text-white">
          <h2 className="text-xl font-bold mb-2">Questions About Our Terms?</h2>
          <p className="text-white/70 text-sm mb-6 max-w-md mx-auto">
            If you have any questions about these Terms &amp; Conditions, please don't hesitate to reach out.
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
              Contact Us
            </Link>
          </div>
        </section>

        {/* Related links */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-4 text-sm text-gray-500">
          <Link href="/privacy" className="hover:text-[rgb(var(--brand-primary))] transition-colors font-medium">Privacy Policy</Link>
          <span className="text-gray-300">·</span>
          <Link href="/returns" className="hover:text-[rgb(var(--brand-primary))] transition-colors font-medium">Returns Policy</Link>
          <span className="text-gray-300">·</span>
          <Link href="/delivery" className="hover:text-[rgb(var(--brand-primary))] transition-colors font-medium">Delivery Info</Link>
        </div>

      </div>
    </div>
  );
}
