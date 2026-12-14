import { useState } from "react";

const initialItems = [
  { id: "notebook", name: "Notebook", unitCents: 1250, quantity: 1 },
  { id: "pen", name: "Fountain pen", unitCents: 890, quantity: 2 },
  { id: "cards", name: "Index cards", unitCents: 345, quantity: 1 },
];

const currency = new Intl.NumberFormat("en-GB", { style: "currency", currency: "GBP" });

export default function App() {
  const [items, setItems] = useState(initialItems);

  return (
    <main>
      <h2>Your cart</h2>
      <ul>
        {items.map((item) => (
          <li key={item.id}>
            <strong>{item.name}</strong> · {currency.format(item.unitCents / 100)} each{" "}
            <button type="button">Decrease</button>{" "}
            <span>{item.quantity}</span>{" "}
            <button type="button">Increase</button>{" "}
            <button type="button" onClick={() => setItems((cart) => cart.filter(({ id }) => id !== item.id))}>
              Remove {item.name}
            </button>
          </li>
        ))}
      </ul>
      <p>Subtotal</p>
    </main>
  );
}
