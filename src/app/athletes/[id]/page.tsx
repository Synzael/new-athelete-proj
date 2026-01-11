import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { Navbar } from "@/components/layout/navbar";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { StarRating, TierBadge } from "@/components/athletes/star-rating";
import { RatingBreakdown } from "@/components/athletes/rating-breakdown";

interface PageProps {
  params: Promise<{ id: string }>;
}

async function getAthlete(id: string) {
  const athlete = await prisma.athlete.findUnique({
    where: { id, isPublic: true },
    include: {
      user: {
        select: {
          email: true,
        },
      },
      performanceStats: {
        orderBy: { createdAt: "desc" },
        take: 10,
      },
      videos: {
        orderBy: { createdAt: "desc" },
        take: 5,
      },
    },
  });

  return athlete;
}

export default async function AthleteProfilePage({ params }: PageProps) {
  const { id } = await params;
  const athlete = await getAthlete(id);

  if (!athlete) {
    notFound();
  }

  const initials = `${athlete.firstName[0]}${athlete.lastName[0]}`.toUpperCase();
  const location = [athlete.hometown, athlete.state].filter(Boolean).join(", ");

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="bg-white rounded-lg shadow p-6 mb-6">
          <div className="flex flex-col md:flex-row gap-6">
            <Avatar className="h-32 w-32">
              <AvatarImage
                src={athlete.profilePictureUrl || undefined}
                alt={`${athlete.firstName} ${athlete.lastName}`}
              />
              <AvatarFallback className="text-3xl font-bold bg-primary/10">
                {initials}
              </AvatarFallback>
            </Avatar>

            <div className="flex-1">
              <div className="flex flex-wrap items-center gap-4 mb-2">
                <h1 className="text-3xl font-bold">
                  {athlete.firstName} {athlete.lastName}
                </h1>
                <TierBadge starRating={Number(athlete.starRating)} />
              </div>

              <StarRating rating={Number(athlete.starRating)} size="lg" />

              <div className="flex flex-wrap gap-2 mt-4">
                <Badge variant="secondary" className="text-sm">
                  {athlete.primarySport}
                </Badge>
                {athlete.positions.map((position) => (
                  <Badge key={position} variant="outline">
                    {position}
                  </Badge>
                ))}
              </div>

              <div className="mt-4 text-muted-foreground space-y-1">
                {athlete.highSchool && <p>{athlete.highSchool}</p>}
                {location && <p>{location}</p>}
                {athlete.graduationYear && (
                  <p>Class of {athlete.graduationYear}</p>
                )}
              </div>
            </div>
          </div>

          {athlete.bio && (
            <div className="mt-6 pt-6 border-t">
              <h2 className="font-semibold mb-2">About</h2>
              <p className="text-muted-foreground whitespace-pre-wrap">
                {athlete.bio}
              </p>
            </div>
          )}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Rating Breakdown */}
          <div className="lg:col-span-1">
            <RatingBreakdown
              performanceScore={Number(athlete.performanceScore)}
              physicalScore={Number(athlete.physicalScore)}
              academicScore={Number(athlete.academicScore)}
              socialScore={Number(athlete.socialScore)}
              evaluationScore={Number(athlete.evaluationScore)}
              compositeScore={Number(athlete.compositeScore)}
              starRating={Number(athlete.starRating)}
            />
          </div>

          <div className="lg:col-span-2 space-y-6">
            {/* Physical Stats */}
            <Card>
              <CardHeader>
                <CardTitle>Physical Profile</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 gap-4">
                  {athlete.heightInches && (
                    <div>
                      <p className="text-sm text-muted-foreground">Height</p>
                      <p className="font-medium">
                        {Math.floor(athlete.heightInches / 12)}&apos;
                        {athlete.heightInches % 12}&quot;
                      </p>
                    </div>
                  )}
                  {athlete.weight && (
                    <div>
                      <p className="text-sm text-muted-foreground">Weight</p>
                      <p className="font-medium">{athlete.weight} lbs</p>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>

            {/* Performance Stats */}
            {athlete.performanceStats.length > 0 && (
              <Card>
                <CardHeader>
                  <CardTitle>Performance Stats</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                    {athlete.performanceStats.map((stat) => (
                      <div key={stat.id} className="p-3 bg-muted rounded-lg">
                        <p className="text-sm text-muted-foreground">
                          {stat.statName}
                        </p>
                        <p className="text-xl font-bold">
                          {stat.statValue}
                          {stat.unit && (
                            <span className="text-sm font-normal ml-1">
                              {stat.unit}
                            </span>
                          )}
                        </p>
                        {stat.eventName && (
                          <p className="text-xs text-muted-foreground">
                            {stat.eventName}
                          </p>
                        )}
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Highlight Videos */}
            {athlete.videos.length > 0 && (
              <Card>
                <CardHeader>
                  <CardTitle>Highlight Videos</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {athlete.videos.map((video) => (
                      <div key={video.id} className="border rounded-lg p-4">
                        <h3 className="font-medium">{video.title || "Highlight"}</h3>
                        {video.description && (
                          <p className="text-sm text-muted-foreground mt-1">
                            {video.description}
                          </p>
                        )}
                        <a
                          href={video.videoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-primary hover:underline text-sm mt-2 inline-block"
                        >
                          Watch Video →
                        </a>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
