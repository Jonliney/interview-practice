const events = [
  { id: 1, label: "Order received" },
  { id: 2, label: "Packed" },
  { id: 3, label: "Dispatched" },
  { id: 4, label: "Delivered" },
];

export function GET() {
  return Response.json({ events });
}
