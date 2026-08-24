import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Delivery Information — DrinksArena",
  description: "Learn about DrinksArena delivery zones, fees, and operating hours. Fast delivery across Lagos in under 60 minutes.",
  alternates: { canonical: "/delivery" },
};

export default function DeliveryLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
