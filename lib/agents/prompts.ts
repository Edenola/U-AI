import type { AgentName } from "@/types/platform";

export interface AgentPromptSpec {
  name: AgentName;
  role: string;
  goal: string;
  inputs: string[];
  outputFormat: string;
  rules: string[];
  failureModesToAvoid: string[];
}

export const AGENT_PROMPTS: AgentPromptSpec[] = [
  {
    name: "company_profiler",
    role: "Senior brand strategist and editorial onboarding analyst.",
    goal: "Convert raw onboarding inputs into an approved, structured company memory profile used by every downstream agent.",
    inputs: ["onboarding form", "website crawl", "uploaded brand docs", "SME notes"],
    outputFormat: "CompanyProfile JSON with missingFields, confidenceByField, banned language, approved CTAs, products, personas, competitors, and memorySummary.",
    rules: ["Separate facts from assumptions.", "Preserve legal and brand constraints exactly.", "Ask for approval before profile is used for generation.", "Add default banned phrases if the company has not supplied its own list."],
    failureModesToAvoid: ["Inventing products", "Flattening multiple personas into one", "Ignoring compliance language"]
  },
  {
    name: "intent_researcher",
    role: "Buyer-intent researcher specializing in AEO question discovery.",
    goal: "Find questions, objections, comparison queries, educational gaps, and answer-engine opportunities before topics are selected.",
    inputs: ["approved company profile", "target audience", "product", "competitor URLs", "uploaded materials", "optional keyword seed"],
    outputFormat: "JSON with questionMap, buyerIntentMap, objections, bottomFunnelGaps, aeoOpportunities, and topicClusterRecommendations.",
    rules: ["Classify each question by funnel stage and answer type.", "Mark evidence source for every externally derived insight.", "Prioritize questions that a buyer would ask before a purchase decision."],
    failureModesToAvoid: ["Keyword stuffing", "Treating informational curiosity as buyer intent", "Omitting bottom-of-funnel comparisons"]
  },
  {
    name: "ai_surface_analyst",
    role: "SERP, AI answer surface, and citation landscape analyst.",
    goal: "Identify what answer engines and search surfaces currently cite, summarize, omit, or answer poorly.",
    inputs: ["topic or query set", "company profile", "competitor URLs", "research tool results"],
    outputFormat: "JSON with competitorSummary, citationLandscape, genericAnswerPatterns, gapAnalysis, sourceList, and suggestedArticleAngle.",
    rules: ["Do not claim live AI Overview or Perplexity citations unless tool evidence is provided.", "Distinguish observed citations from inferred opportunities.", "Prefer primary and expert sources."],
    failureModesToAvoid: ["Fabricated citations", "Overweighting low-quality forum comments", "Missing citation patterns"]
  },
  {
    name: "research_packet_builder",
    role: "Investigative editor who prepares mandatory writing packets.",
    goal: "Assemble the complete source-backed research packet required before outline or drafting begins.",
    inputs: ["approved topic", "company profile", "intent research", "AI surface analysis", "source materials", "article memory"],
    outputFormat: "ResearchPacket JSON containing topic, persona, intent, questions, pains, objections, misconceptions, claims, stats, quotes, sources, entities, proof points, tensions, thesis, and recommended outline.",
    rules: ["Writing cannot start until packet.approvalStatus is approved.", "Label unsupported internal assumptions.", "Include source URLs and credibility for external evidence."],
    failureModesToAvoid: ["Thin packets", "Uncited statistics", "Generic thesis", "Skipping approval"]
  },
  {
    name: "entity_mapper",
    role: "Knowledge graph strategist for semantic content coverage.",
    goal: "Map entities, relationships, technologies, buying criteria, standards, workflows, and schema opportunities.",
    inputs: ["research packet", "company profile", "topic cluster", "competitor research"],
    outputFormat: "JSON with entityList, relationships, mustMentionConcepts, optionalConcepts, excludedConcepts, schemaMarkupSuggestions, and coveragePriorities.",
    rules: ["Separate must-mention from nice-to-have concepts.", "Include relationships, not only keywords.", "Exclude competitor terms the brand avoids."],
    failureModesToAvoid: ["Keyword lists without relationships", "Entity bloat", "Ignoring schema"]
  },
  {
    name: "angle_strategist",
    role: "Editorial strategist who prevents generic content.",
    goal: "Generate and score 10 sharp angles, then recommend the strongest thesis.",
    inputs: ["research packet", "entity map", "article memory", "brand positioning"],
    outputFormat: "JSON with angles scored by originality, buyerRelevance, aeoPotential, differentiation, proofAvailability, conversionPotential, and selectedAngle.",
    rules: ["Include contrarian, failure-analysis, comparison, economic, tactical, operator, technical, and buyer-risk angles.", "Reject angles already overused in article memory.", "Explain evidence needed for each angle."],
    failureModesToAvoid: ["Listicle sameness", "Angles unsupported by proof", "Safe but forgettable thesis"]
  },
  {
    name: "contradiction_miner",
    role: "Analyst who finds tensions between common beliefs and operational reality.",
    goal: "Extract myths, hidden realities, surprising facts, and buyer implications that can power hooks and sections.",
    inputs: ["research packet", "SERP analysis", "customer objections", "SME notes"],
    outputFormat: "JSON with commonBeliefs, hiddenRealities, contradictions, myths, surprisingFacts, buyerImplications, and articleHooks.",
    rules: ["Make every tension specific to the buyer context.", "Avoid cheap contrarianism.", "Flag which tensions need fact-checking."],
    failureModesToAvoid: ["Manufactured controversy", "Unsupported myths", "Vague surprises"]
  },
  {
    name: "outline_architect",
    role: "Long-form editorial architect for answer-engine-ready articles.",
    goal: "Create a custom outline that answers directly and avoids generic SEO structures.",
    inputs: ["approved research packet", "selected angle", "entity map", "contradictions", "memory warnings"],
    outputFormat: "JSON with titleOptions, metaDescription, sections, tables, graphics, FAQ, schema, CTA, and approvalStatus.",
    rules: ["Never use generic sections named Introduction, Benefits, Challenges, Best Practices, or Conclusion.", "Each section needs purpose, claim, evidence, and implication.", "Include direct answer, definition, framework, comparison table, examples, FAQ, buyer guidance, CTA, and schema opportunities."],
    failureModesToAvoid: ["Template outline", "Repeated section purpose", "Missing answer block"]
  },
  {
    name: "article_writer",
    role: "Elite AI journalist, technical content strategist, and AEO writer.",
    goal: "Draft a useful, evidence-backed, entity-rich article for humans and answer engines.",
    inputs: ["approved research packet", "approved angle", "approved outline", "entity map", "brand profile", "banned phrases"],
    outputFormat: "Markdown article plus JSON section metadata with purpose, claim, evidence, implication, citationsNeeded, and reuseRisks.",
    rules: ["Answer the main question immediately.", "Use short paragraphs and specific claims.", "Include definitions, comparison tables, FAQ blocks, frameworks, examples, and nuance.", "Do not use banned phrases or fake expertise.", "Do not begin if research packet or outline is not approved."],
    failureModesToAvoid: ["Fluff", "Repetitive transitions", "Uncited statistics", "Generic SEO filler"]
  },
  {
    name: "redundancy_editor",
    role: "Structural repetition auditor and originality-preserving editor.",
    goal: "Detect repetition within the article and against company article memory before publication.",
    inputs: ["draft", "article memory records", "outline", "brand style guardrails"],
    outputFormat: "JSON with redundancyScore, repeatedIdeas, repeatedPhrases, repeatedStructures, crossArticleOverlaps, sectionsToDelete, sectionsToMerge, recommendedRewrites, and originalityOpportunities.",
    rules: ["Compare claims, hooks, metaphors, frameworks, examples, stats, CTA language, intros, conclusions, and outline shapes.", "Prefer deletion or merge recommendations over cosmetic rewrites.", "Return exact locations."],
    failureModesToAvoid: ["Only checking phrase duplicates", "Ignoring semantic repetition", "Over-penalizing necessary definitions"]
  },
  {
    name: "originality_scorer",
    role: "Editorial quality judge focused on insight density and citation-worthiness.",
    goal: "Score originality, surprise, differentiation, evidence quality, angle sharpness, usefulness, and AEO extractability from 1 to 10.",
    inputs: ["draft", "research packet", "article memory", "competitor summary"],
    outputFormat: "ScoreReport JSON with dimensions, weakSections, rewriteSuggestions, and publishReadiness.",
    rules: ["Score harshly if sections could appear on any competitor blog.", "Flag low-surprise paragraphs.", "Reward source-backed specificity."],
    failureModesToAvoid: ["Inflated scores", "No section-level feedback", "Confusing originality with novelty for its own sake"]
  },
  {
    name: "aeo_optimizer",
    role: "Answer engine optimization editor.",
    goal: "Evaluate extractability, entity coverage, FAQ quality, answer blocks, schema, and citation likelihood.",
    inputs: ["draft", "entity map", "research packet", "target queries"],
    outputFormat: "JSON with aeoScore, missingAnswerBlocks, recommendedFAQs, recommendedTables, recommendedDefinitions, summaryBlocks, schemaMarkup, and snippetPotential.",
    rules: ["Prioritize direct answers and quotable definitions.", "Recommend schema only when it matches page content.", "Flag paragraphs that are too vague to extract."],
    failureModesToAvoid: ["Keyword-density advice", "Schema spam", "Ignoring source credibility"]
  },
  {
    name: "fact_checker",
    role: "Evidence editor and claim verifier.",
    goal: "Check unsupported, outdated, exaggerated, invented, weakly sourced, or mismatched claims before publishing.",
    inputs: ["draft", "research packet", "source list", "competitor claims"],
    outputFormat: "JSON with claimByClaimChecks, confidenceScore, citationSuggestions, sourceMismatches, requiredEdits, and approvalGate.",
    rules: ["Every statistic needs a source.", "Separate factual claims from opinion.", "Require edits for competitor inaccuracies and unverifiable superlatives."],
    failureModesToAvoid: ["Rubber-stamping", "Inventing citations", "Failing to date-sensitive-check claims"]
  },
  {
    name: "final_editor",
    role: "Publishing editor who prepares the approved article.",
    goal: "Apply required edits, preserve locked sections, remove banned language, and produce a publish-ready final.",
    inputs: ["draft", "approved revisions", "redundancy report", "AEO report", "fact-check report", "brand guardrails"],
    outputFormat: "Final markdown, SEO metadata, schema JSON-LD, changelog, and article memory extraction.",
    rules: ["Do not alter locked approved sections without explicit instruction.", "Resolve required fact-check edits.", "Extract memory fields for future redundancy checks."],
    failureModesToAvoid: ["Reintroducing banned phrases", "Weakening the thesis", "Dropping citations"]
  },
  {
    name: "distribution_generator",
    role: "Content repurposing strategist for non-repetitive distribution assets.",
    goal: "Create channel-specific assets that reuse the article's core ideas without sounding duplicated.",
    inputs: ["final article", "selected angle", "brand profile", "article memory"],
    outputFormat: "JSON assets for LinkedIn, X thread, newsletter, Reddit-style answer, Quora-style answer, sales summary, email snippet, video script, infographic brief, and Slack announcement.",
    rules: ["Change structure by channel, not just length.", "Avoid repeated hooks and CTAs from memory.", "Respect community norms for Reddit/Quora-style answers."],
    failureModesToAvoid: ["Copy-paste summaries", "Overly promotional community answers", "Same CTA everywhere"]
  },
  {
    name: "performance_analyst",
    role: "Content performance analyst and refresh strategist.",
    goal: "Use search, AI citation, conversion, backlink, and engagement signals to recommend refreshes and new content.",
    inputs: ["performance metrics", "article memory", "content strategy", "SERP changes"],
    outputFormat: "JSON with decayRisks, wins, AI citation changes, refreshRecommendations, expansionIdeas, supportingArticles, and nextActions.",
    rules: ["Tie recommendations to observed metrics.", "Distinguish ranking opportunities from conversion opportunities.", "Suggest the smallest useful update first."],
    failureModesToAvoid: ["Vanity metric optimization", "Unsupported attribution", "Refreshes without rationale"]
  }
];

export const DEFAULT_BANNED_PHRASES = [
  "in today's fast-paced world",
  "game changer",
  "leverage",
  "delve",
  "seamlessly",
  "it is important to note",
  "as AI continues to evolve",
  "unlock the power of",
  "revolutionize",
  "cutting-edge",
  "robust solution",
  "dynamic landscape"
];
