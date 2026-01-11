import { redirect } from "next/navigation";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { StarRating, TierBadge } from "@/components/athletes/star-rating";
import { RatingBreakdown } from "@/components/athletes/rating-breakdown";

export default async function ProfilePage() {
  const session = await getServerSession(authOptions);

  if (!session?.user) {
    redirect("/login");
  }

  if (session.user.role !== "ATHLETE") {
    redirect("/dashboard");
  }

  const athlete = await prisma.athlete.findUnique({
    where: { userId: session.user.id },
    include: {
      performanceStats: {
        orderBy: { createdAt: "desc" },
      },
      videos: {
        orderBy: { createdAt: "desc" },
      },
    },
  });

  if (!athlete) {
    redirect("/profile/edit");
  }

  const initials = `${athlete.firstName[0]}${athlete.lastName[0]}`.toUpperCase();
  const location = [athlete.hometown, athlete.state].filter(Boolean).join(", ");

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold">My Profile</h1>
        <Button asChild>
          <Link href="/profile/edit">Edit Profile</Link>
        </Button>
      </div>

      {/* Profile Header */}
      <div className="bg-white rounded-lg shadow p-6">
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
              <h2 className="text-2xl font-bold">
                {athlete.firstName} {athlete.lastName}
              </h2>
              <TierBadge starRating={Number(athlete.starRating)} />
              {!athlete.isPublic && (
                <Badge variant="secondary">Private</Badge>
              )}
            </div>

            <StarRating rating={Number(athlete.starRating)} size="lg" />

            <div className="flex flex-wrap gap-2 mt-4">
              <Badge variant="secondary">{athlete.primarySport}</Badge>
              {athlete.positions.map((position) => (
                <Badge key={position} variant="outline">
                  {position}
                </Badge>
              ))}
            </div>

            <div className="mt-4 text-muted-foreground">
              {athlete.highSchool && <p>{athlete.highSchool}</p>}
              {location && <p>{location}</p>}
              {athlete.graduationYear && <p>Class of {athlete.graduationYear}</p>}
            </div>
          </div>
        </div>

        {athlete.bio && (
          <div className="mt-6 pt-6 border-t">
            <h3 className="font-semibold mb-2">About</h3>
            <p className="text-muted-foreground whitespace-pre-wrap">{athlete.bio}</p>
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
                {athlete.heightInches ? (
                  <div>
                    <p className="text-sm text-muted-foreground">Height</p>
                    <p className="font-medium">
                      {Math.floor(athlete.heightInches / 12)}&apos;
                      {athlete.heightInches % 12}&quot;
                    </p>
                  </div>
                ) : (
                  <div>
                    <p className="text-sm text-muted-foreground">Height</p>
                    <p className="text-muted-foreground">Not set</p>
                  </div>
                )}
                {athlete.weight ? (
                  <div>
                    <p className="text-sm text-muted-foreground">Weight</p>
                    <p className="font-medium">{athlete.weight} lbs</p>
                  </div>
                ) : (
                  <div>
                    <p className="text-sm text-muted-foreground">Weight</p>
                    <p className="text-muted-foreground">Not set</p>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Performance Stats */}
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle>Performance Stats</CardTitle>
              <Button variant="outline" size="sm" asChild>
                <Link href="/profile/edit#stats">Add Stats</Link>
              </Button>
            </CardHeader>
            <CardContent>
              {athlete.performanceStats.length === 0 ? (
                <p className="text-muted-foreground">
                  No performance stats added yet. Add your stats to improve your rating!
                </p>
              ) : (
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  {athlete.performanceStats.map((stat) => (
                    <div key={stat.id} className="p-3 bg-muted rounded-lg">
                      <p className="text-sm text-muted-foreground">{stat.statName}</p>
                      <p className="text-xl font-bold">
                        {stat.statValue}
                        {stat.unit && (
                          <span className="text-sm font-normal ml-1">{stat.unit}</span>
                        )}
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>

          {/* Videos */}
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle>Highlight Videos</CardTitle>
              <Button variant="outline" size="sm" asChild>
                <Link href="/profile/edit#videos">Add Videos</Link>
              </Button>
            </CardHeader>
            <CardContent>
              {athlete.videos.length === 0 ? (
                <p className="text-muted-foreground">
                  No videos added yet. Add your highlights to stand out!
                </p>
              ) : (
                <div className="space-y-4">
                  {athlete.videos.map((video) => (
                    <div key={video.id} className="border rounded-lg p-4">
                      <h4 className="font-medium">{video.title || "Highlight"}</h4>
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
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
