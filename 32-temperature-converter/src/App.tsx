import { useState } from "react";

export default function App() {
  const [source, setSource] = useState("celsius");
  const [input, setInput] = useState("0");

  return (
    <main>
      <label htmlFor="unit">Source unit</label>
      <select id="unit" value={source} onChange={(event) => setSource(event.target.value)}>
        <option value="celsius">Celsius</option>
        <option value="fahrenheit">Fahrenheit</option>
      </select>
      <label>Temperature <input inputMode="decimal" value={input} onChange={(event) => setInput(event.target.value)} /></label>
      <button type="button">Swap</button>
      <output>—</output>
    </main>
  );
}
