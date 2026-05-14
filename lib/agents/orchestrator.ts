import type { AgentName, ApprovalStatus } from "@/types/platform";

export interface AgentStep {
  name: AgentName;
  requiresApprovalBefore?: boolean;
  approvalArtifact?: "company_profile" | "content_strategy" | "topic" | "research_packet" | "angle" | "outline" | "final_article";
  stores: string[];
  canRunAutomatically: boolean;
}

export const AGENT_FLOW: AgentStep[] = [
  { name: "company_profiler", approvalArtifact: "company_profile", stores: ["companies", "brand_profiles", "source_materials"], canRunAutomatically: false },
  { name: "intent_researcher", requiresApprovalBefore: true, stores: ["agent_runs", "topic_clusters", "content_strategies"], canRunAutomatically: true },
  { name: "ai_surface_analyst", stores: ["agent_runs", "research_sources", "competitor_findings"], canRunAutomatically: true },
  { name: "research_packet_builder", approvalArtifact: "research_packet", stores: ["research_packets", "article_briefs"], canRunAutomatically: false },
  { name: "entity_mapper", requiresApprovalBefore: true, stores: ["entity_maps", "agent_runs"], canRunAutomatically: true },
  { name: "angle_strategist", approvalArtifact: "angle", stores: ["angles", "agent_runs"], canRunAutomatically: false },
  { name: "contradiction_miner", stores: ["contradictions", "agent_runs"], canRunAutomatically: true },
  { name: "outline_architect", approvalArtifact: "outline", stores: ["outlines", "agent_runs"], canRunAutomatically: false },
  { name: "article_writer", requiresApprovalBefore: true, stores: ["drafts", "agent_runs"], canRunAutomatically: true },
  { name: "redundancy_editor", stores: ["redundancy_reports", "agent_runs"], canRunAutomatically: true },
  { name: "originality_scorer", stores: ["originality_reports", "agent_runs"], canRunAutomatically: true },
  { name: "aeo_optimizer", stores: ["aeo_reports", "agent_runs"], canRunAutomatically: true },
  { name: "fact_checker", stores: ["fact_check_reports", "agent_runs"], canRunAutomatically: true },
  { name: "final_editor", approvalArtifact: "final_article", stores: ["final_articles", "article_memory_records"], canRunAutomatically: false },
  { name: "distribution_generator", stores: ["distribution_assets", "agent_runs"], canRunAutomatically: true },
  { name: "performance_analyst", stores: ["performance_recommendations", "agent_runs"], canRunAutomatically: true }
];

export function canDraftArticle(researchPacketStatus: ApprovalStatus, outlineStatus: ApprovalStatus) {
  return researchPacketStatus === "approved" && outlineStatus === "approved";
}
