export const dynamic = "force-dynamic";

let revenueReads = 0;
let inventoryReads = 0;

async function readRevenue() {
  await new Promise((resolve) => setTimeout(resolve, 200));
  return { amount: 720, sequence: ++revenueReads };
}

async function readInventory(fail: boolean) {
  await new Promise((resolve) => setTimeout(resolve, 500));
  if (++inventoryReads === 1 && fail) throw new Error("Temporary inventory fixture failure");
  return { count: 18, sequence: inventoryReads };
}

export default async function Page({ searchParams }: { searchParams: Promise<{ fail?: string }> }) {
  const query = await searchParams;
  const [revenue, inventory] = await Promise.all([readRevenue(), readInventory(query.fail === "1")]);

  return (
    <main>
      <h1>Shop dashboard</h1>
      <section><h2>Revenue</h2><p>£{revenue.amount} · Read {revenue.sequence}</p></section>
      <section><h2>Inventory</h2><p>{inventory.count} items · Read {inventory.sequence}</p></section>
    </main>
  );
}
