import { useState } from "react";

function ThemePreview() {
  return <p style={{ padding: 12, background: "#edf2f7", color: "#172033" }}>Preview card</p>;
}

function ThemeStatus() {
  return <p>Effective appearance: Light</p>;
}

export default function App() {
  const [preference, setPreference] = useState("system");

  return (
    <main>
      <label htmlFor="theme">Appearance preference</label>
      <select id="theme" value={preference} onChange={(event) => setPreference(event.target.value)}>
        <option value="system">System</option>
        <option value="light">Light</option>
        <option value="dark">Dark</option>
      </select>
      <ThemeStatus />
      <ThemePreview />
    </main>
  );
}
