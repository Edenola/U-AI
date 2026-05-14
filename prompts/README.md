# Production Agent Prompts

The canonical prompt registry lives in `lib/agents/prompts.ts` so prompts can be versioned, tested, and loaded by API routes. Each prompt follows the same contract:

- **Role**: editorial or research specialty.
- **Goal**: job to complete.
- **Inputs**: required context objects.
- **Output format**: strict JSON or Markdown + JSON metadata.
- **Rules**: hard requirements.
- **Failure modes**: issues the agent must actively avoid.

Runtime implementation should render the relevant prompt with the latest approved company profile, article memory excerpts, source list, approval state, and structured output schema.
