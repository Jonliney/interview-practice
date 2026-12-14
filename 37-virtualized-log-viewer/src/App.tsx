const logs = Array.from({ length: 20_000 }, (_, index) => ({
  id: index + 1,
  severity: index % 7 === 0 ? "Error" : "Info",
  message: "Processed batch " + (index + 1),
}));

export default function App() {
  return (
    <main>
      <label htmlFor="severity">Severity</label>
      <select id="severity"><option value="">All</option><option>Info</option><option>Error</option></select>
      <button type="button">Jump to latest</button>
      <div aria-label="Log entries" role="region" tabIndex={0} style={{ height: 320, overflowY: "auto" }}>
        {logs.map((row) => (
          <div key={row.id} style={{ height: 32 }}>#{row.id} · {row.severity} · {row.message}</div>
        ))}
      </div>
    </main>
  );
}
