import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { createAthleteSchema, searchAthletesSchema } from "@/lib/validations/athlete";
import { calculateCompositeScore, calculateStarRating } from "@/services/rating.service";
import { Prisma } from "@prisma/client";

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const params = Object.fromEntries(searchParams.entries());

    const validated = searchAthletesSchema.parse(params);
    const { page, limit, sport, minStars, maxStars, state, graduationYear, q } = validated;

    const skip = (page - 1) * limit;

    const where: Prisma.AthleteWhereInput = {
      isPublic: true,
    };

    if (sport) {
      where.primarySport = { equals: sport, mode: "insensitive" };
    }

    if (minStars !== undefined || maxStars !== undefined) {
      where.starRating = {
        gte: minStars ?? 0,
        lte: maxStars ?? 5,
      };
    }

    if (state) {
      where.state = { equals: state, mode: "insensitive" };
    }

    if (graduationYear) {
      where.graduationYear = graduationYear;
    }

    if (q) {
      where.OR = [
        { firstName: { contains: q, mode: "insensitive" } },
        { lastName: { contains: q, mode: "insensitive" } },
        { highSchool: { contains: q, mode: "insensitive" } },
        { college: { contains: q, mode: "insensitive" } },
        { hometown: { contains: q, mode: "insensitive" } },
      ];
    }

    const [athletes, total] = await Promise.all([
      prisma.athlete.findMany({
        where,
        skip,
        take: limit,
        orderBy: { starRating: "desc" },
        include: {
          user: {
            select: {
              email: true,
            },
          },
        },
      }),
      prisma.athlete.count({ where }),
    ]);

    return NextResponse.json({
      athletes,
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
    });
  } catch (error) {
    console.error("Error fetching athletes:", error);
    return NextResponse.json(
      { error: "Failed to fetch athletes" },
      { status: 500 }
    );
  }
}

export async function POST(req: NextRequest) {
  try {
    const session = await getServerSession(authOptions);

    if (!session?.user) {
      return NextResponse.json(
        { error: "Unauthorized" },
        { status: 401 }
      );
    }

    if (session.user.role !== "ATHLETE" && session.user.role !== "ADMIN") {
      return NextResponse.json(
        { error: "Only athletes can create athlete profiles" },
        { status: 403 }
      );
    }

    // Check if user already has an athlete profile
    const existingAthlete = await prisma.athlete.findUnique({
      where: { userId: session.user.id },
    });

    if (existingAthlete) {
      return NextResponse.json(
        { error: "You already have an athlete profile" },
        { status: 400 }
      );
    }

    const body = await req.json();
    const validated = createAthleteSchema.parse(body);

    // Calculate initial rating (all zeros means 1 star)
    const compositeScore = calculateCompositeScore({
      performanceScore: 0,
      physicalScore: 0,
      academicScore: 0,
      socialScore: 0,
      evaluationScore: 0,
    });
    const starRating = calculateStarRating(compositeScore);

    const athlete = await prisma.athlete.create({
      data: {
        userId: session.user.id,
        ...validated,
        dateOfBirth: validated.dateOfBirth ? new Date(validated.dateOfBirth) : null,
        compositeScore,
        starRating,
      },
      include: {
        user: {
          select: {
            email: true,
          },
        },
      },
    });

    return NextResponse.json({ athlete }, { status: 201 });
  } catch (error) {
    if (error instanceof Error && error.name === "ZodError") {
      return NextResponse.json(
        { error: "Validation failed", details: error },
        { status: 400 }
      );
    }

    console.error("Error creating athlete:", error);
    return NextResponse.json(
      { error: "Failed to create athlete profile" },
      { status: 500 }
    );
  }
}
