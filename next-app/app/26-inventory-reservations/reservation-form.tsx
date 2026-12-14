"use client";

import { useEffect, useState } from "react";

type StockItem = { sku: string; name: string; remaining: number };

export default function ReservationForm() {
  const [items, setItems] = useState<StockItem[]>([]);
  const [stockStatus, setStockStatus] = useState<"loading" | "ready" | "error">("loading");

  useEffect(() => {
    const controller = new AbortController();

    async function loadStock() {
      try {
        const response = await fetch("/26-inventory-reservations/api", { signal: controller.signal });
        if (!response.ok) throw new Error("Could not read inventory");
        const data: { items: StockItem[] } = await response.json();
        setItems(data.items);
        setStockStatus("ready");
      } catch {
        if (!controller.signal.aborted) setStockStatus("error");
      }
    }

    void loadStock();
    return () => controller.abort();
  }, []);

  if (stockStatus === "loading") return <p role="status">Loading inventory…</p>;
  if (stockStatus === "error") return <p role="alert">Inventory could not load. Reload to try again.</p>;

  return (
    <form onSubmit={(event) => event.preventDefault()}>
      <label>
        Item
        <select name="sku">
          {items.map((item) => (
            <option key={item.sku} value={item.sku}>{item.name} · {item.remaining} available</option>
          ))}
        </select>
      </label>
      <label>Quantity <input name="quantity" type="number" min={1} defaultValue={1} required /></label>
      <button type="submit">Reserve</button>
    </form>
  );
}
