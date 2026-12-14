export const dynamic = "force-dynamic";

async function readRevenue() {
  await new Promise((resolve) => setTimeout(resolve, 400));
  return "£820";
}

async function readReturns() {
  await new Promise((resolve) => setTimeout(resolve, 1300));
  return 3;
}

export default async function Page() {
  const revenue = await readRevenue();
  const returns = await readReturns();

  return <main><h1>Operations reports</h1><p>Revenue: {revenue}</p><p>Returns: {returns}</p></main>;
}
