import { notFound } from "next/navigation";

const plans = [
  { id: "stand", name: "Laptop stand", gb: 30, fr: 36 },
  { id: "sleeve", name: "Laptop sleeve", gb: 18, fr: 22 },
];

export default async function Page({ params }: { params: Promise<{ region: string; item: string }> }) {
  const { region, item } = await params;
  const product = plans.find((plan) => plan.id === item);
  if (!product) notFound();

  return <main><h1>{product.name}</h1><p>Requested region: {region}</p><p>£{product.gb}</p></main>;
}
