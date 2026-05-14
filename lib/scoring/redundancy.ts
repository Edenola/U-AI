import type { ArticleMemoryRecord } from "@/types/platform";

export function findBannedPhraseHits(text: string, bannedPhrases: string[]) {
  const normalized = text.toLowerCase();
  return bannedPhrases.filter((phrase) => normalized.includes(phrase.toLowerCase()));
}

export function scoreMemoryOverlap(draftText: string, memoryRecords: ArticleMemoryRecord[]) {
  const normalizedDraft = draftText.toLowerCase();
  const overlaps = memoryRecords.flatMap((record) => {
    const reusedClaims = record.mainClaims.filter((claim) => normalizedDraft.includes(claim.toLowerCase()));
    const reusedExamples = record.examplesUsed.filter((example) => normalizedDraft.includes(example.toLowerCase()));
    const reusedFrameworks = record.frameworksUsed.filter((framework) => normalizedDraft.includes(framework.toLowerCase()));
    return [...reusedClaims, ...reusedExamples, ...reusedFrameworks].map((text) => ({ articleId: record.id, text }));
  });

  return {
    overlapCount: overlaps.length,
    overlaps,
    redundancyScore: Math.max(0, 10 - overlaps.length * 0.75)
  };
}
