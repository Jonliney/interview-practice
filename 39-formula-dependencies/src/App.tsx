import { useState } from "react";

const initialCells = { A1: "3", A2: "3", B1: "=A1+A2", B2: "=B1+B1" };

export default function App() {
  const [cells, setCells] = useState(initialCells);

  return (
    <main>
      {Object.entries(cells).map(([id, value]) => (
        <div key={id}>
          <label>{id} <input value={value} onChange={(event) => setCells((current) => ({ ...current, [id]: event.target.value }))} /></label>
          <output> —</output>
        </div>
      ))}
    </main>
  );
}
