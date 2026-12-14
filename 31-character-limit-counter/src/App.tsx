import { useState } from "react";

const limit = 24;

export default function App() {
  const [draft, setDraft] = useState("On the way");

  return (
    <main>
      <label>Status <textarea value={draft} onChange={(event) => setDraft(event.target.value)} /></label>
      <p>Up to {limit} characters</p>
      <button type="button">Publish</button>
    </main>
  );
}
