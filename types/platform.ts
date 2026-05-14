export type ApprovalStatus = "draft" | "pending_review" | "approved" | "rejected" | "locked";
export type FunnelStage = "awareness" | "consideration" | "decision" | "retention";
export type AgentName =
  | "company_profiler"
  | "intent_researcher"
  | "ai_surface_analyst"
  | "research_packet_builder"
  | "entity_mapper"
  | "angle_strategist"
  | "contradiction_miner"
  | "outline_architect"
  | "article_writer"
  | "redundancy_editor"
  | "originality_scorer"
  | "aeo_optimizer"
  | "fact_checker"
  | "final_editor"
  | "distribution_generator"
  | "performance_analyst";

export interface CompanyProfile {
  id: string;
  name: string;
  website?: string;
  industry: string;
  productDescription: string;
  targetCustomers: string[];
  idealCustomerProfiles: Persona[];
  painPointsSolved: string[];
  competitors: Competitor[];
  positioning: string;
  toneOfVoice: string;
  bannedPhrases: string[];
  preferredCtas: string[];
  productsToPromote: string[];
  subjectMatterExperts: SubjectMatterExpert[];
  sourceMaterialIds: string[];
  brandGuidelines?: string;
  approvedAt?: string;
}

export interface Persona {
  id: string;
  name: string;
  role: string;
  companyType: string;
  pains: string[];
  objections: string[];
  buyingCriteria: string[];
}

export interface Competitor {
  id: string;
  name: string;
  url?: string;
  positioning?: string;
  contentStrengths?: string[];
  contentGaps?: string[];
}

export interface SubjectMatterExpert {
  id: string;
  name: string;
  title: string;
  expertise: string[];
  approvedQuotes?: string[];
}

export interface TopicOpportunity {
  id: string;
  clusterId: string;
  title: string;
  format: "pillar" | "supporting" | "comparison" | "faq" | "problem_solution" | "best_x_for_y" | "how_to" | "thought_leadership";
  funnelStage: FunnelStage;
  searchIntent: string;
  aeoIntent: string;
  priorityScore: number;
  difficultyScore: number;
  aeoOpportunityScore: number;
  buyerRelevanceScore: number;
  rationale: string;
}

export interface ResearchPacket {
  id: string;
  articleTopic: string;
  companyId: string;
  productRelevance: string;
  buyerPersona: string;
  funnelStage: FunnelStage;
  primarySearchIntent: string;
  primaryAeoIntent: string;
  primaryQuestion: string;
  secondaryQuestions: string[];
  customerPains: string[];
  salesObjections: string[];
  commonMisconceptions: string[];
  competitorClaims: EvidenceItem[];
  missingAngles: string[];
  usefulStatistics: EvidenceItem[];
  expertQuotes: EvidenceItem[];
  customerQuotes: EvidenceItem[];
  sourceUrls: SourceReference[];
  forumInsights: EvidenceItem[];
  entitiesToMention: string[];
  relatedConcepts: string[];
  internalProofPoints: string[];
  examples: string[];
  caseStudies: string[];
  contradictionOpportunities: string[];
  recommendedThesis: string;
  recommendedOutline: OutlineSection[];
  approvalStatus: ApprovalStatus;
}

export interface EvidenceItem {
  claim: string;
  source?: string;
  confidence: "low" | "medium" | "high";
  usageGuidance?: string;
}

export interface SourceReference {
  url: string;
  title: string;
  publisher?: string;
  retrievedAt: string;
  credibility: "low" | "medium" | "high";
}

export interface OutlineSection {
  id: string;
  heading: string;
  purpose: string;
  claim: string;
  evidenceNeeded: string[];
  implication: string;
  locked?: boolean;
}

export interface ArticleMemoryRecord {
  id: string;
  companyId: string;
  title: string;
  url?: string;
  status: "draft" | "published" | "archived";
  topic: string;
  angle: string;
  thesis: string;
  hook: string;
  introSummary: string;
  conclusionSummary: string;
  cta: string;
  mainClaims: string[];
  frameworksUsed: string[];
  metaphorsUsed: string[];
  examplesUsed: string[];
  statisticsUsed: string[];
  sourcesUsed: string[];
  entitiesCovered: string[];
  targetPersona: string;
  funnelStage: FunnelStage;
  publicationDate?: string;
  embeddingText: string;
}

export interface ScoreReport {
  overallScore: number;
  dimensions: Record<string, number>;
  weakSections: Array<{ sectionId: string; issue: string; recommendation: string }>;
}

export interface AgentRun<TInput = unknown, TOutput = unknown> {
  id: string;
  companyId: string;
  articleId?: string;
  agentName: AgentName;
  input: TInput;
  output?: TOutput;
  status: "queued" | "running" | "succeeded" | "failed";
  error?: string;
  createdAt: string;
  completedAt?: string;
}
