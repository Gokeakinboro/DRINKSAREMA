import type { Metadata } from "next";
import CategoryClient from "./CategoryClient";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  // Prettify slug for title (e.g. "beer-ciders" → "Beer & Ciders")
  const name = slug
    .split("-")
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ");

  // Canonical is always the bare category URL — no query params (strips ?sort, ?page, ?sub, ?minPrice, ?maxPrice)
  return {
    title: `Buy ${name} Online in Nigeria — DrinksArena`,
    description: `Shop ${name} online with fast delivery across Lagos and Nigeria. Browse our full range on DrinksArena.`,
    alternates: { canonical: `/category/${slug}` },
  };
}

export default function CategoryPage({ params }: Props) {
  return <CategoryClient />;
}
