import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { searchAthletesSchema } from "@/lib/validations/athlete";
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
        { primarySport: { contains: q, mode: "insensitive" } },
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
          college: true,
          graduationYear: true,
          starRating: true,
          compositeScore: true,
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
    console.error("Error searching athletes:", error);
    return NextResponse.json(
      { error: "Failed to search athletes" },
      { status: 500 }
    );
  }
}
