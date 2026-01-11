"use client";

import { cn } from "@/lib/utils";

interface StarRatingProps {
  rating: number;
  size?: "sm" | "md" | "lg";
  showValue?: boolean;
  className?: string;
}

const sizeClasses = {
  sm: "text-lg",
  md: "text-2xl",
  lg: "text-4xl",
};

export function StarRating({
  rating,
  size = "md",
  showValue = true,
  className,
}: StarRatingProps) {
  const fullStars = Math.floor(rating);
  const hasHalfStar = rating % 1 >= 0.5;
  const emptyStars = 5 - fullStars - (hasHalfStar ? 1 : 0);

  return (
    <div className={cn("flex items-center gap-1", className)}>
      <div className={cn("flex text-yellow-400", sizeClasses[size])}>
        {Array.from({ length: fullStars }).map((_, i) => (
          <span key={`full-${i}`}>&#9733;</span>
        ))}
        {hasHalfStar && <span className="relative">&#9734;<span className="absolute left-0 top-0 overflow-hidden w-1/2">&#9733;</span></span>}
        {Array.from({ length: emptyStars }).map((_, i) => (
          <span key={`empty-${i}`} className="text-gray-300">
            &#9734;
          </span>
        ))}
      </div>
      {showValue && (
        <span className="ml-2 text-muted-foreground font-medium">
          {rating.toFixed(1)}
        </span>
      )}
    </div>
  );
}

interface TierBadgeProps {
  starRating: number;
  className?: string;
}

const tierConfig: Record<number, { label: string; color: string }> = {
  5.0: { label: "Elite NIL Prospect", color: "bg-purple-100 text-purple-800 border-purple-200" },
  4.5: { label: "Power 5 Ready", color: "bg-blue-100 text-blue-800 border-blue-200" },
  4.0: { label: "D1 Potential", color: "bg-green-100 text-green-800 border-green-200" },
  3.5: { label: "High D1/Mid-Major", color: "bg-teal-100 text-teal-800 border-teal-200" },
  3.0: { label: "Solid College Athlete", color: "bg-yellow-100 text-yellow-800 border-yellow-200" },
  2.5: { label: "D2/D3 Prospect", color: "bg-orange-100 text-orange-800 border-orange-200" },
  2.0: { label: "Developmental", color: "bg-amber-100 text-amber-800 border-amber-200" },
  1.5: { label: "Emerging Talent", color: "bg-gray-100 text-gray-800 border-gray-200" },
  1.0: { label: "Early Stage", color: "bg-slate-100 text-slate-800 border-slate-200" },
};

export function TierBadge({ starRating, className }: TierBadgeProps) {
  const tier = tierConfig[starRating] || tierConfig[1.0];

  return (
    <span
      className={cn(
        "inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border",
        tier.color,
        className
      )}
    >
      {tier.label}
    </span>
  );
}
