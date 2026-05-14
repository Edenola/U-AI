# API Route Plan

- `GET/POST /api/companies`: create, enrich, and approve company profiles.
- `GET/POST /api/articles`: create article briefs and enforce workflow gates.
- `GET/POST /api/agent-runs`: queue agent runs, render prompt specs, validate output, and persist artifacts.
- `POST /api/approvals`: approve or reject company profiles, strategies, topics, packets, angles, outlines, and final articles.
- `POST /api/reports/redundancy`: run deterministic and model-based redundancy checks.
- `POST /api/reports/aeo`: run AEO optimizer.
- `POST /api/reports/fact-check`: run fact checker with source audit.
- `POST /api/distribution`: generate channel-specific assets after final approval.
- `POST /api/performance/import`: import Search Console, analytics, CRM, backlink, and citation metrics.
