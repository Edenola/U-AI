import { NextResponse } from "next/server";
import { AGENT_FLOW } from "@/lib/agents/orchestrator";
import { AGENT_PROMPTS } from "@/lib/agents/prompts";

export async function GET() {
  return NextResponse.json({ flow: AGENT_FLOW, prompts: AGENT_PROMPTS.map((prompt) => prompt.name) });
}

export async function POST(request: Request) {
  const body = await request.json();
  const prompt = AGENT_PROMPTS.find((candidate) => candidate.name === body.agentName);

  if (!prompt) {
    return NextResponse.json({ error: "Unknown agentName" }, { status: 400 });
  }

  return NextResponse.json({
    status: "queued",
    prompt,
    input: body.input,
    note: "MVP stub: wire this route to the model adapter, zod validation, and agent_runs persistence."
  }, { status: 202 });
}
