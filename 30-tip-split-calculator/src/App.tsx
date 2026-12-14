import { useState } from "react";

export default function App() {
  const [bill, setBill] = useState("10.00");
  const [tip, setTip] = useState("15");
  const [party, setParty] = useState("3");

  return (
    <main>
      <label>Bill in pounds <input inputMode="decimal" value={bill} onChange={(event) => setBill(event.target.value)} /></label>
      <label>Tip percent <input inputMode="numeric" value={tip} onChange={(event) => setTip(event.target.value)} /></label>
      <label>Party size <input inputMode="numeric" value={party} onChange={(event) => setParty(event.target.value)} /></label>
      <output>— per person</output>
    </main>
  );
}
