const intervals = [
  { label: "Warm-up", seconds: 4 },
  { label: "Work", seconds: 6 },
  { label: "Rest", seconds: 5 },
];

export default function App() {
  return (
    <main>
      <p>{intervals.map(({ label, seconds }) => label + " " + seconds + "s").join(" · ")}</p>
      <output>{intervals[0].label} · {intervals[0].seconds}s remaining</output>
      <div><button type="button">Start</button> <button type="button">Pause</button> <button type="button">Reset</button></div>
    </main>
  );
}
