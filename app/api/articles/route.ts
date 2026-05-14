import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json({
    status: "planned",
    workflow: ["topic", "research_packet", "angle", "outline", "draft", "reports", "final", "distribution"]
  });
}

export async function POST(request: Request) {
  const body = await request.json();
  return NextResponse.json({
    status: "accepted",
    guardrail: "research_packet_and_outline_required_before_draft",
    articleBrief: body
  }, { status: 202 });
}
