import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { calculateCompositeScore, calculateStarRating } from "@/services/rating.service";

interface RouteParams {
  params: Promise<{ athleteId: string }>;
}

export async function POST(req: NextRequest, { params }: RouteParams) {
  try {
    const session = await getServerSession(authOptions);

    if (!session?.user) {
      return NextResponse.json(
        { error: "Unauthorized" },
        { status: 401 }
      );
    }

    // Only admins can force recalculate
    if (session.user.role !== "ADMIN") {
      return NextResponse.json(
        { error: "Only admins can recalculate ratings" },
        { status: 403 }
      );
    }

    const { athleteId } = await params;

    const athlete = await prisma.athlete.findUnique({
      where: { id: athleteId },
    });

    if (!athlete) {
      return NextResponse.json(
        { error: "Athlete not found" },
        { status: 404 }
      );
    }

    const scores = {
      performanceScore: Number(athlete.performanceScore),
      physicalScore: Number(athlete.physicalScore),
      academicScore: Number(athlete.academicScore),
      socialScore: Number(athlete.socialScore),
      evaluationScore: Number(athlete.evaluationScore),
    };

    const compositeScore = calculateCompositeScore(scores);
    const starRating = calculateStarRating(compositeScore);

    const updatedAthlete = await prisma.athlete.update({
      where: { id: athleteId },
      data: {
        compositeScore,
        starRating,
      },
    });

    return NextResponse.json({
      message: "Rating recalculated successfully",
      athlete: updatedAthlete,
      previousRating: {
        compositeScore: Number(athlete.compositeScore),
        starRating: Number(athlete.starRating),
      },
      newRating: {
        compositeScore,
        starRating,
      },
    });
  } catch (error) {
    console.error("Error recalculating rating:", error);
    return NextResponse.json(
      { error: "Failed to recalculate rating" },
      { status: 500 }
    );
  }
}
