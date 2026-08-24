import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact Us — DrinksArena",
  description: "Get in touch with DrinksArena. Reach our team for order support, event enquiries, or general questions. We respond within 24 hours.",
  alternates: { canonical: "/contact" },
};

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
