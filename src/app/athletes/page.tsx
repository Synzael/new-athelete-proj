import { Suspense } from "react";
import { prisma } from "@/lib/prisma";
import { AthleteCard } from "@/components/athletes/athlete-card";
import { Navbar } from "@/components/layout/navbar";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

interface SearchParams {
  sport?: string;
  minStars?: string;
  maxStars?: string;
  state?: string;
  q?: string;
  page?: string;
}

async function getAthletes(searchParams: SearchParams) {
  const page = parseInt(searchParams.page || "1");
  const limit = 12;
  const skip = (page - 1) * limit;

  const where: {
    isPublic: boolean;
    primarySport?: { equals: string; mode: "insensitive" };
    state?: { equals: string; mode: "insensitive" };
    starRating?: { gte?: number; lte?: number };
    OR?: Array<{
      firstName?: { contains: string; mode: "insensitive" };
      lastName?: { contains: string; mode: "insensitive" };
      highSchool?: { contains: string; mode: "insensitive" };
    }>;
  } = {
    isPublic: true,
  };

  if (searchParams.sport) {
    where.primarySport = { equals: searchParams.sport, mode: "insensitive" };
  }

  if (searchParams.state) {
    where.state = { equals: searchParams.state, mode: "insensitive" };
  }

  if (searchParams.minStars || searchParams.maxStars) {
    where.starRating = {
      gte: parseFloat(searchParams.minStars || "0"),
      lte: parseFloat(searchParams.maxStars || "5"),
    };
  }

  if (searchParams.q) {
    where.OR = [
      { firstName: { contains: searchParams.q, mode: "insensitive" } },
      { lastName: { contains: searchParams.q, mode: "insensitive" } },
      { highSchool: { contains: searchParams.q, mode: "insensitive" } },
    ];
  }

  const [athletes, total] = await Promise.all([
    prisma.athlete.findMany({
      where,
      skip,
      take: limit,
      orderBy: { starRating: "desc" },
      select: {
        id: true,
        firstName: true,
        lastName: true,
        primarySport: true,
        positions: true,
        profilePictureUrl: true,
        hometown: true,
        state: true,
        highSchool: true,
        graduationYear: true,
        starRating: true,
      },
    }),
    prisma.athlete.count({ where }),
  ]);

  return {
    athletes,
    pagination: {
      page,
      limit,
      total,
      totalPages: Math.ceil(total / limit),
    },
  };
}

async function getSports() {
  const sports = await prisma.athlete.findMany({
    where: { isPublic: true },
    select: { primarySport: true },
    distinct: ["primarySport"],
  });
  return sports.map((s) => s.primarySport);
}

export default async function AthletesPage({
  searchParams,
}: {
  searchParams: Promise<SearchParams>;
}) {
  const params = await searchParams;
  const { athletes, pagination } = await getAthletes(params);
  const sports = await getSports();

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold">Athlete Directory</h1>
          <p className="text-muted-foreground mt-2">
            Discover talented athletes across all sports
          </p>
        </div>

        {/* Filters */}
        <div className="bg-white p-4 rounded-lg shadow mb-6">
          <form className="flex flex-wrap gap-4">
            <div className="flex-1 min-w-[200px]">
              <Input
                name="q"
                placeholder="Search athletes..."
                defaultValue={params.q}
              />
            </div>

            <Select name="sport" defaultValue={params.sport || ""}>
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="All Sports" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="">All Sports</SelectItem>
                {sports.map((sport) => (
                  <SelectItem key={sport} value={sport}>
                    {sport}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Select name="minStars" defaultValue={params.minStars || ""}>
              <SelectTrigger className="w-[150px]">
                <SelectValue placeholder="Min Stars" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="">Any Rating</SelectItem>
                <SelectItem value="4">4+ Stars</SelectItem>
                <SelectItem value="3">3+ Stars</SelectItem>
                <SelectItem value="2">2+ Stars</SelectItem>
              </SelectContent>
            </Select>

            <Button type="submit">Search</Button>
          </form>
        </div>

        {/* Results */}
        <Suspense fallback={<div>Loading...</div>}>
          {athletes.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-muted-foreground">No athletes found</p>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                {athletes.map((athlete) => (
                  <AthleteCard
                    key={athlete.id}
                    id={athlete.id}
                    firstName={athlete.firstName}
                    lastName={athlete.lastName}
                    primarySport={athlete.primarySport}
                    positions={athlete.positions}
                    profilePictureUrl={athlete.profilePictureUrl}
                    hometown={athlete.hometown}
                    state={athlete.state}
                    highSchool={athlete.highSchool}
                    graduationYear={athlete.graduationYear}
                    starRating={Number(athlete.starRating)}
                  />
                ))}
              </div>

              {/* Pagination */}
              <div className="flex justify-center gap-2 mt-8">
                {pagination.page > 1 && (
                  <Button variant="outline" asChild>
                    <a href={`/athletes?page=${pagination.page - 1}`}>
                      Previous
                    </a>
                  </Button>
                )}
                <span className="py-2 px-4 text-muted-foreground">
                  Page {pagination.page} of {pagination.totalPages}
                </span>
                {pagination.page < pagination.totalPages && (
                  <Button variant="outline" asChild>
                    <a href={`/athletes?page=${pagination.page + 1}`}>Next</a>
                  </Button>
                )}
              </div>
            </>
          )}
        </Suspense>
      </main>
    </div>
  );
}
