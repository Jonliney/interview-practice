import Link from "next/link";
import { notFound } from "next/navigation";
import { products } from "../../products";

export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const product = products.find((item) => item.id === id);
  if (!product) notFound();

  return <main><h1>{product.name}</h1><p>{product.details}</p><Link href="/70-intercepted-product-details">All products</Link></main>;
}
