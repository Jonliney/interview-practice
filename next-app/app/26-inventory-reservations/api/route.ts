export const runtime = "nodejs";

const inventory = [
  { sku: "lamp", name: "Desk lamp", remaining: 2 },
  { sku: "stand", name: "Monitor stand", remaining: 5 },
];

export function GET() {
  return Response.json({ items: inventory }, { headers: { "Cache-Control": "no-store" } });
}

export function POST() {
  return Response.json({ error: "Reservation creation is not implemented" }, { status: 501 });
}
