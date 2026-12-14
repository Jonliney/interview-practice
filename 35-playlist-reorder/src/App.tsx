const tracks = [
  { id: "signal", label: "Signal" },
  { id: "coastline", label: "Coastline" },
  { id: "hour", label: "The blue hour" },
  { id: "crossing", label: "Night crossing" },
];

export default function App() {
  return (
    <main>
      <button type="button" disabled>Undo move</button>
      <ol>
        {tracks.map((track) => (
          <li key={track.id}>
            {track.label}{" "}
            <button aria-label={"Move " + track.label + " earlier"} type="button">Up</button>{" "}
            <button aria-label={"Move " + track.label + " later"} type="button">Down</button>
          </li>
        ))}
      </ol>
    </main>
  );
}
