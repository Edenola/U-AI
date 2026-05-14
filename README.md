# AEO Content Operating System

A Next.js + TypeScript blueprint and MVP scaffold for an AI-powered content strategist and creator platform. The product helps companies move from approved company memory to audience research, topic strategy, source-backed research packets, angle selection, outline approval, article drafting, AEO optimization, redundancy prevention, originality scoring, fact checking, distribution, and performance feedback.

## Why this is not a generic blog writer

The workflow is intentionally gated:

1. Company profile is approved as long-term memory.
2. Intent and topic strategy generate opportunities.
3. A research packet is mandatory before writing.
4. Angle and outline are approved by a human.
5. Drafting only starts from approved packet + outline.
6. Redundancy, originality, AEO, and fact-check reports block weak content.
7. Final article updates the article memory layer.

## Repository map

- `docs/PRODUCT_REQUIREMENTS.md`: product requirements and MVP scope.
- `docs/SYSTEM_ARCHITECTURE.md`: stack, layers, memory, and orchestration architecture.
- `docs/IMPLEMENTATION_ROADMAP.md`: phased build plan with risks and acceptance criteria.
- `docs/UI_WIREFRAMES.md`: main screen descriptions.
- `docs/API_ROUTE_PLAN.md`: planned backend route surface.
- `supabase/schema.sql`: Postgres/Supabase schema with pgvector memory indexes.
- `types/platform.ts`: core TypeScript domain types.
- `lib/agents/prompts.ts`: production prompt specifications for all agents.
- `lib/agents/orchestrator.ts`: gated agent flow.
- `lib/scoring/redundancy.ts`: deterministic repetition guardrail helpers.
- `app/`: initial Next.js UI and API route stubs.

## Local development

```bash
npm install
npm run dev
```

Set these environment variables when connecting the database and model layer:

```bash
NEXT_PUBLIC_SUPABASE_URL=
SUPABASE_SERVICE_ROLE_KEY=
OPENAI_API_KEY=
ANTHROPIC_API_KEY=
```
