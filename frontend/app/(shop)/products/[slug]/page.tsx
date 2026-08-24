import type { Metadata } from "next";
import ProductDetailClient from "./ProductDetailClient";

interface Props {
  params: Promise<{ slug: string }>;
}

async function fetchProduct(slug: string) {
  try {
    const apiUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api/v1";
    const res = await fetch(`${apiUrl}/products/${slug}`, { next: { revalidate: 3600 } });
    if (!res.ok) return null;
    return res.json();
  } catch {
    return null;
  }
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const product = await fetchProduct(slug);

  const title = product?.name
    ? `${product.name} — DrinksArena`
    : "Product — DrinksArena";

  const description = product?.description
    ? product.description.slice(0, 155)
    : `Buy ${slug.replace(/-/g, " ")} online with fast delivery across Nigeria. Shop on DrinksArena.`;

  return {
    title,
    description,
    alternates: { canonical: `/products/${slug}` },
  };
}

export default function ProductPage({ params }: Props) {
  return <ProductDetailClient />;
}
