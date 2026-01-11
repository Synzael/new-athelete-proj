/**
 * Rating Service
 * Implements the weighted star rating algorithm for athletes
 *
 * Weight Distribution:
 * - Performance: 40%
 * - Physical: 20%
 * - Academic: 15%
 * - Social: 15%
 * - Evaluation: 10%
 */

export interface RatingScores {
  performanceScore: number;
  physicalScore: number;
  academicScore: number;
  socialScore: number;
  evaluationScore: number;
}

export interface RatingBreakdown {
  performanceScore: number;
  physicalScore: number;
  academicScore: number;
  socialScore: number;
  evaluationScore: number;
  compositeScore: number;
  starRating: number;
  tierLabel: string;
  weights: typeof WEIGHTS;
}

const WEIGHTS = {
  performance: 0.4,
  physical: 0.2,
  academic: 0.15,
  social: 0.15,
  evaluation: 0.1,
} as const;

/**
 * Star rating thresholds based on composite score
 */
const STAR_THRESHOLDS: Array<{ minScore: number; stars: number; label: string }> = [
  { minScore: 90, stars: 5.0, label: "Elite NIL Prospect" },
  { minScore: 80, stars: 4.5, label: "Power 5 Ready" },
  { minScore: 70, stars: 4.0, label: "D1 Potential" },
  { minScore: 60, stars: 3.5, label: "High D1/Mid-Major" },
  { minScore: 50, stars: 3.0, label: "Solid College Athlete" },
  { minScore: 40, stars: 2.5, label: "D2/D3 Prospect" },
  { minScore: 30, stars: 2.0, label: "Developmental" },
  { minScore: 20, stars: 1.5, label: "Emerging Talent" },
  { minScore: 0, stars: 1.0, label: "Early Stage" },
];

/**
 * Clamp a value between 0 and 100
 */
function clamp(value: number): number {
  return Math.max(0, Math.min(100, value));
}

/**
 * Calculate the composite score from individual rating components
 * @param scores - The individual rating scores (0-100 scale)
 * @returns The weighted composite score (0-100)
 */
export function calculateCompositeScore(scores: RatingScores): number {
  const composite =
    clamp(scores.performanceScore) * WEIGHTS.performance +
    clamp(scores.physicalScore) * WEIGHTS.physical +
    clamp(scores.academicScore) * WEIGHTS.academic +
    clamp(scores.socialScore) * WEIGHTS.social +
    clamp(scores.evaluationScore) * WEIGHTS.evaluation;

  return Math.round(composite * 100) / 100;
}

/**
 * Convert a composite score to a star rating (1-5)
 * @param compositeScore - The composite score (0-100)
 * @returns The star rating (1.0, 1.5, 2.0, 2.5, 3.0, 3.5, 4.0, 4.5, or 5.0)
 */
export function calculateStarRating(compositeScore: number): number {
  const score = clamp(compositeScore);

  for (const threshold of STAR_THRESHOLDS) {
    if (score >= threshold.minScore) {
      return threshold.stars;
    }
  }

  return 1.0;
}

/**
 * Get the tier label for a star rating
 * @param starRating - The star rating (1-5)
 * @returns The tier label
 */
export function getTierLabel(starRating: number): string {
  const threshold = STAR_THRESHOLDS.find((t) => t.stars === starRating);
  return threshold?.label ?? "Early Stage";
}

/**
 * Get a complete rating breakdown
 * @param scores - The individual rating scores
 * @returns Complete breakdown with composite score, star rating, and tier label
 */
export function getRatingBreakdown(scores: RatingScores): RatingBreakdown {
  const compositeScore = calculateCompositeScore(scores);
  const starRating = calculateStarRating(compositeScore);
  const tierLabel = getTierLabel(starRating);

  return {
    performanceScore: clamp(scores.performanceScore),
    physicalScore: clamp(scores.physicalScore),
    academicScore: clamp(scores.academicScore),
    socialScore: clamp(scores.socialScore),
    evaluationScore: clamp(scores.evaluationScore),
    compositeScore,
    starRating,
    tierLabel,
    weights: WEIGHTS,
  };
}

/**
 * Calculate the contribution of each component to the composite score
 * @param scores - The individual rating scores
 * @returns An object with the contribution of each component
 */
export function getScoreContributions(scores: RatingScores): Record<string, number> {
  return {
    performance: Math.round(clamp(scores.performanceScore) * WEIGHTS.performance * 100) / 100,
    physical: Math.round(clamp(scores.physicalScore) * WEIGHTS.physical * 100) / 100,
    academic: Math.round(clamp(scores.academicScore) * WEIGHTS.academic * 100) / 100,
    social: Math.round(clamp(scores.socialScore) * WEIGHTS.social * 100) / 100,
    evaluation: Math.round(clamp(scores.evaluationScore) * WEIGHTS.evaluation * 100) / 100,
  };
}
