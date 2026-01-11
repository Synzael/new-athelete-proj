"use client";

import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { StarRating, TierBadge } from "./star-rating";

interface AthleteCardProps {
  id: string;
  firstName: string;
  lastName: string;
  primarySport: string;
  positions?: string[];
  profilePictureUrl?: string | null;
  hometown?: string | null;
  state?: string | null;
  highSchool?: string | null;
  graduationYear?: number | null;
  starRating: number;
}

export function AthleteCard({
  id,
  firstName,
  lastName,
  primarySport,
  positions = [],
  profilePictureUrl,
  hometown,
  state,
  highSchool,
  graduationYear,
  starRating,
}: AthleteCardProps) {
  const initials = `${firstName[0]}${lastName[0]}`.toUpperCase();
  const location = [hometown, state].filter(Boolean).join(", ");

  return (
    <Link href={`/athletes/${id}`}>
      <Card className="hover:shadow-lg transition-shadow cursor-pointer h-full">
        <CardContent className="p-4">
          <div className="flex items-start gap-4">
            <Avatar className="h-16 w-16">
              <AvatarImage src={profilePictureUrl || undefined} alt={`${firstName} ${lastName}`} />
              <AvatarFallback className="text-lg font-semibold bg-primary/10">
                {initials}
              </AvatarFallback>
            </Avatar>

            <div className="flex-1 min-w-0">
              <h3 className="font-semibold text-lg truncate">
                {firstName} {lastName}
              </h3>
              <StarRating rating={starRating} size="sm" />
            </div>
          </div>

          <div className="mt-4 space-y-2">
            <div className="flex items-center gap-2 flex-wrap">
              <Badge variant="secondary">{primarySport}</Badge>
              {positions.slice(0, 2).map((position) => (
                <Badge key={position} variant="outline">
                  {position}
                </Badge>
              ))}
            </div>

            <TierBadge starRating={starRating} />

            <div className="text-sm text-muted-foreground space-y-1">
              {highSchool && <p className="truncate">{highSchool}</p>}
              {location && <p className="truncate">{location}</p>}
              {graduationYear && <p>Class of {graduationYear}</p>}
            </div>
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}
