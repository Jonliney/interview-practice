const receipt = { order: "WB-104", text: "Workshop receipt\nOrder WB-104\nTotal: £32.00\n" };

export function GET() {
  return Response.json({ order: receipt.order, error: "Download not implemented" }, { status: 501 });
}
