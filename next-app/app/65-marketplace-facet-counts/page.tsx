const items = [
  { id: "p1", name: "Birch tray", material: "wood", color: "blue" },
  { id: "p2", name: "Oak tray", material: "wood", color: "red" },
  { id: "p3", name: "Steel tray", material: "metal", color: "blue" },
];

export default function Page() {
  return (
    <main>
      <h1>Marketplace</h1>
      <div><button type="button">Wood</button> <button type="button">Metal</button></div>
      <div><button type="button">Blue</button> <button type="button">Red</button></div>
      <ul>{items.map((item) => <li key={item.id}>{item.name} · {item.material} · {item.color}</li>)}</ul>
    </main>
  );
}
