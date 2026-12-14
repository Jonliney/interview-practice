const registrations = [
  { id: "r1", name: "Kim, Jules", day: "2026-04-16" },
  { id: "r2", name: 'Ana "AJ" Flores', day: "2026-04-17" },
  { id: "r3", name: "Yemi Park", day: "2026-04-16" },
];

export function GET() {
  return Response.json({ registrations });
}
