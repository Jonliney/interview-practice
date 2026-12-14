import { notFound } from "next/navigation";

const shipments = [{ id: "s1", status: "Preparing" }, { id: "s2", status: "Dispatched" }];
let failureUsed = false;

export default async function Page({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ fail?: string }>;
}) {
  const { id } = await params;
  const { fail } = await searchParams;
  const shipment = shipments.find((item) => item.id === id);
  if (!shipment) notFound();

  if (fail === "1" && !failureUsed) {
    failureUsed = true;
    throw new Error("Temporary shipment fixture failure");
  }

  return <main><h1>Shipment {id}</h1><p>{shipment.status}</p></main>;
}
