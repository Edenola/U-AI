# System Architecture

## Default stack
- Next.js App Router for UI and API routes.
- TypeScript for shared contracts.
- Tailwind CSS for fast dashboard implementation.
- Postgres/Supabase for relational data, auth, file storage, row-level security, and pgvector memory.
- OpenAI and/or Anthropic for generation and evaluation agents.
- Optional research connectors: Firecrawl for crawling, Tavily/SerpAPI for search, Exa for semantic web discovery, Perplexity API for answer surface comparison.

## Application layers
1. **UI layer**: dashboard screens for onboarding, strategy, article workflow, reports, memory, and performance.
2. **API layer**: typed route handlers for companies, articles, agent runs, approvals, reports, and exports.
3. **Agent service layer**: prompt registry, orchestrator, model adapter, structured output validation, retry policy, and audit logging.
4. **Research connector layer**: adapters for search, crawl, forum, competitor, and uploaded source ingestion.
5. **Memory layer**: article memory records, embeddings, source material chunks, brand profile summaries, and redundancy retrieval.
6. **Evaluation layer**: deterministic checks for banned phrases, repeated n-grams, section-purpose overlap, and model-based scoring.

## Agent orchestration model
The MVP can use a custom state-machine orchestrator because the approval gates are explicit and the workflow is linear with report fan-out. LangGraph can be added in Phase 2 if branching, retries, and long-running tool calls become more complex.

## Storage strategy
- Store canonical structured artifacts as JSONB for prompt-ready reuse.
- Store source materials and article memory embeddings in pgvector.
- Store every agent run input/output for auditability and prompt improvement.
- Store approval state on each major artifact rather than hiding it in workflow logs.

## Security and compliance
- Use Supabase RLS by workspace/company membership.
- Keep provider API keys server-side only.
- Store uploaded docs in private buckets.
- Add citation and claim audit trail before enabling direct publishing.
