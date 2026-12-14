const tickets = Array.from({ length: 24 }, (_, index) => ({
  id: index + 1,
  title: "Ticket " + (index + 1),
  status: index % 2 === 0 ? "open" : "closed",
}));

export default function Page() {
  return (
    <main>
      <h1>Support tickets</h1>
      <p><button type="button">All</button> <button type="button">Open</button> <button type="button">Closed</button></p>
      <ul>{tickets.map((ticket) => <li key={ticket.id}>#{ticket.id} · {ticket.title} · {ticket.status}</li>)}</ul>
      <button type="button">Previous</button> <button type="button">Next</button>
    </main>
  );
}
