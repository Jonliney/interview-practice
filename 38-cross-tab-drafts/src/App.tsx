import { useState } from "react";

const initial = { version: 0, text: "Plan next week's workshop" };

export default function App() {
  const [draft, setDraft] = useState(initial.text);

  return (
    <main>
      <p>Saved version {initial.version}</p>
      <label>Workshop note <textarea value={draft} onChange={(event) => setDraft(event.target.value)} /></label>
      <button type="button">Save note</button>
    </main>
  );
}
