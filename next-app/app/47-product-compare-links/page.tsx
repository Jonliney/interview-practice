const products = [
  { id: "ash", name: "Ash stool", weight: "3 kg" },
  { id: "birch", name: "Birch stool", weight: "4 kg" },
  { id: "oak", name: "Oak stool", weight: "6 kg" },
];

export default function Page() {
  return (
    <main>
      <h1>Compare stools</h1>
      <ul>{products.map((product) => <li key={product.id}>{product.name} · {product.weight} <button type="button">Add</button></li>)}</ul>
      <p>No comparison yet.</p>
    </main>
  );
}
