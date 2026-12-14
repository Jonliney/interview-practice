const slots = ["09:00", "09:30", "10:00", "10:30", "11:00", "11:30", "12:00", "12:30"];

export default function App() {
  return (
    <main>
      <div aria-label="Timeline" role="group" style={{ display: "flex", overflowX: "auto", gap: 4 }}>
        {slots.map((slot) => <button type="button" key={slot}>{slot}</button>)}
      </div>
      <output>No range selected</output>
    </main>
  );
}
