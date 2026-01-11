"use client";

import { Progress } from "@/components/ui/progress";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { StarRating, TierBadge } from "./star-rating";

interface RatingBreakdownProps {
  performanceScore: number;
  physicalScore: number;
  academicScore: number;
  socialScore: number;
  evaluationScore: number;
  compositeScore: number;
  starRating: number;
}

const WEIGHT_LABELS = {
  performance: { label: "Performance", weight: "40%", description: "On-field performance metrics" },
  physical: { label: "Physical", weight: "20%", description: "Physical attributes & measurables" },
  academic: { label: "Academic", weight: "15%", description: "Academic standing & eligibility" },
  social: { label: "Social/NIL", weight: "15%", description: "Social media & NIL potential" },
  evaluation: { label: "Evaluation", weight: "10%", description: "Coach & scout evaluations" },
};

export function RatingBreakdown({
  performanceScore,
  physicalScore,
  academicScore,
  socialScore,
  evaluationScore,
  compositeScore,
  starRating,
}: RatingBreakdownProps) {
  const scores = [
    { key: "performance", score: performanceScore },
    { key: "physical", score: physicalScore },
    { key: "academic", score: academicScore },
    { key: "social", score: socialScore },
    { key: "evaluation", score: evaluationScore },
  ] as const;

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center justify-between">
          <span>Rating Breakdown</span>
          <TierBadge starRating={starRating} />
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="flex items-center justify-center flex-col gap-2">
          <StarRating rating={starRating} size="lg" />
          <p className="text-sm text-muted-foreground">
            Composite Score: {compositeScore.toFixed(1)}/100
          </p>
        </div>

        <div className="space-y-4">
          {scores.map(({ key, score }) => {
            const config = WEIGHT_LABELS[key];
            return (
              <div key={key} className="space-y-1">
                <div className="flex justify-between text-sm">
                  <div>
                    <span className="font-medium">{config.label}</span>
                    <span className="text-muted-foreground ml-2">({config.weight})</span>
                  </div>
                  <span className="font-medium">{score.toFixed(0)}/100</span>
                </div>
                <Progress value={score} className="h-2" />
                <p className="text-xs text-muted-foreground">{config.description}</p>
              </div>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
}
