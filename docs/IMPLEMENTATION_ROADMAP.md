# Implementation Roadmap

## Phase 1: MVP
### Features
- Company profile setup with banned phrases, CTAs, competitors, products, SMEs, and source materials.
- Topic strategy generator and opportunity board.
- Mandatory research packet builder.
- Angle selection, custom outline, article draft, redundancy report, AEO score, originality score, and article memory.

### Technical requirements
- Next.js dashboard, Supabase Postgres, typed agent prompts, structured output validation, pgvector extension, and basic OpenAI model adapter.

### Implementation steps
1. Create database schema and RLS.
2. Build company profile form and approval state.
3. Add agent run API with prompt registry and artifact persistence.
4. Build article wizard with gated states.
5. Implement deterministic banned-phrase and redundancy helpers.
6. Add report screens and final memory extraction.

### Risks
- Thin source data produces weak packets.
- Overly broad prompts create generic content.
- Evaluation agents may inflate scores without strict rubrics.

### Acceptance criteria
- Draft button is disabled unless packet and outline are approved.
- Redundancy report compares against at least the last 20 company memory records.
- Final article creates an article memory record with claims, hooks, examples, stats, sources, and CTA.

## Phase 2: Research and distribution
### Features
- Competitor and SERP research connectors.
- Source ingestion and chunking.
- Advanced agent orchestration and queueing.
- Distribution asset generation.

### Technical requirements
- Background jobs, crawl/search adapters, citation extraction, chunk embeddings, source credibility scoring, and export endpoints.

### Acceptance criteria
- Research packet includes externally sourced claims and URLs.
- Distribution assets are generated after final approval and vary hooks/CTAs from memory.

## Phase 3: Performance and SaaS
### Features
- Ranking, impressions, clicks, conversions, AI citations, backlinks, social engagement, update opportunities, team roles, billing, CMS integrations.

### Technical requirements
- Integrations with Google Search Console, analytics, CRM, backlink providers, and citation monitoring workflows.

### Acceptance criteria
- Performance analyst generates refresh recommendations tied to observed metrics.
- Team roles and billing are production-ready.
