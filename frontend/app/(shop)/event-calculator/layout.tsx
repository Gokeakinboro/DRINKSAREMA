import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Event Drink Calculator — DrinksArena",
  description: "Plan your event drinks with DrinksArena's free calculator. Get instant quantity and budget estimates for parties, weddings, and corporate events in Nigeria.",
  alternates: { canonical: "/event-calculator" },
};

export default function EventCalculatorLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
