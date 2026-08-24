import type { Metadata } from "next";
import SearchClient from "./SearchClient";

export const metadata: Metadata = {
  title: "Search — DrinksArena",
  description: "Search for drinks, spirits, beer, wine and more on DrinksArena.",
  robots: { index: false, follow: true },
};

export default function SearchPage() {
  return <SearchClient />;
}
