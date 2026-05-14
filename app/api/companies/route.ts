import { NextResponse } from "next/server";
import { DEFAULT_BANNED_PHRASES } from "@/lib/agents/prompts";

export async function GET() {
  return NextResponse.json({
    status: "planned",
    entity: "companies",
    defaultBannedPhrases: DEFAULT_BANNED_PHRASES,
    message: "Connect Supabase to list company profiles."
  });
}

export async function POST(request: Request) {
  const body = await request.json();
  return NextResponse.json({
    status: "accepted",
    nextGate: "company_profile_approval",
    companyDraft: body
  }, { status: 202 });
}
