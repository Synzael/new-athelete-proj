import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { StarRating, TierBadge } from "@/components/athletes/star-rating";

export default async function DashboardPage() {
  const session = await getServerSession(authOptions);

  if (!session?.user) {
    return null;
  }

  const athlete = session.user.role === "ATHLETE"
    ? await prisma.athlete.findUnique({
        where: { userId: session.user.id },
      })
    : null;

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold">
          Welcome back, {session.user.firstName || "User"}!
        </h1>
        <p className="text-muted-foreground mt-2">
          Here&apos;s what&apos;s happening with your account
        </p>
      </div>

      {session.user.role === "ATHLETE" && (
        <>
          {athlete ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Your Rating</CardTitle>
                  <CardDescription>Current star rating</CardDescription>
                </CardHeader>
                <CardContent>
                  <StarRating rating={Number(athlete.starRating)} size="lg" />
                  <TierBadge starRating={Number(athlete.starRating)} className="mt-2" />
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Composite Score</CardTitle>
                  <CardDescription>Overall score out of 100</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-4xl font-bold">
                    {Number(athlete.compositeScore).toFixed(1)}
                  </p>
                  <p className="text-muted-foreground text-sm mt-1">
                    Based on performance, physical, academic, social, and evaluation scores
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Profile Status</CardTitle>
                  <CardDescription>Visibility settings</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center gap-2">
                    <div
                      className={`w-3 h-3 rounded-full ${
                        athlete.isPublic ? "bg-green-500" : "bg-yellow-500"
                      }`}
                    />
                    <span>{athlete.isPublic ? "Public" : "Private"}</span>
                  </div>
                  <p className="text-muted-foreground text-sm mt-2">
                    {athlete.isPublic
                      ? "Your profile is visible to coaches and brands"
                      : "Only you can see your profile"}
                  </p>
                </CardContent>
              </Card>
            </div>
          ) : (
            <Card>
              <CardHeader>
                <CardTitle>Create Your Athlete Profile</CardTitle>
                <CardDescription>
                  Get discovered by coaches and brands
                </CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-4">
                  You haven&apos;t created your athlete profile yet. Create one now to:
                </p>
                <ul className="list-disc list-inside text-muted-foreground mb-6 space-y-1">
                  <li>Get your star rating based on our transparent algorithm</li>
                  <li>Showcase your stats and highlight videos</li>
                  <li>Be discovered by college coaches and NIL brands</li>
                </ul>
                <Button asChild>
                  <Link href="/profile/edit">Create Profile</Link>
                </Button>
              </CardContent>
            </Card>
          )}

          {athlete && (
            <div className="flex gap-4">
              <Button asChild>
                <Link href="/profile">View My Profile</Link>
              </Button>
              <Button variant="outline" asChild>
                <Link href="/profile/edit">Edit Profile</Link>
              </Button>
            </div>
          )}
        </>
      )}

      {session.user.role === "COACH" && (
        <Card>
          <CardHeader>
            <CardTitle>Coach Dashboard</CardTitle>
            <CardDescription>Find your next recruit</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground mb-4">
              Browse our athlete directory to find prospects that match your criteria.
            </p>
            <Button asChild>
              <Link href="/athletes">Browse Athletes</Link>
            </Button>
          </CardContent>
        </Card>
      )}

      {session.user.role === "BRAND" && (
        <Card>
          <CardHeader>
            <CardTitle>Brand Dashboard</CardTitle>
            <CardDescription>Find athletes for NIL opportunities</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground mb-4">
              Discover athletes with high NIL potential for your brand partnerships.
            </p>
            <Button asChild>
              <Link href="/athletes">Browse Athletes</Link>
            </Button>
          </CardContent>
        </Card>
      )}

      {session.user.role === "ADMIN" && (
        <Card>
          <CardHeader>
            <CardTitle>Admin Dashboard</CardTitle>
            <CardDescription>Platform management</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground mb-4">
              You have admin access to manage all profiles and ratings.
            </p>
            <Button asChild>
              <Link href="/athletes">Manage Athletes</Link>
            </Button>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
