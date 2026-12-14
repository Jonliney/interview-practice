const plans = [
  { id: "starter", name: "Starter", monthly: 10, annual: 100 },
  { id: "studio", name: "Studio", monthly: 25, annual: 240 },
];

export default function Page() {
  return (
    <main>
      <h1>Plans</h1>
      <div><button type="button">Monthly</button> <button type="button">Annual</button></div>
      <ul>{plans.map((plan) => <li key={plan.id}>{plan.name} · £{plan.monthly} per month</li>)}</ul>
    </main>
  );
}
