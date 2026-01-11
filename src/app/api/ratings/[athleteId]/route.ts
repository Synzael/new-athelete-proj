import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { updateRatingScoresSchema } from "@/lib/validations/athlete";
import { calculateCompositeScore, calculateStarRating } from "@/services/rating.service";

interface RouteParams {
  params: Promise<{ athleteId: string }>;
}

export async function PUT(req: NextRequest, { params }: RouteParams) {
  try {
    const session = await getServerSession(authOptions);

    if (!session?.user) {
      return NextResponse.json(
        { error: "Unauthorized" },
        { status: 401 }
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

    // Only the athlete owner or admin can update rating scores
    const isOwner = session.user.id === athlete.userId;
    const isAdmin = session.user.role === "ADMIN";

    if (!isOwner && !isAdmin) {
      return NextResponse.json(
        { error: "You don't have permission to update ratings" },
        { status: 403 }
      );
    }

    const body = await req.json();
    const validated = updateRatingScoresSchema.parse(body);

    // Merge with existing scores
    const scores = {
      performanceScore: validated.performanceScore ?? Number(athlete.performanceScore),
      physicalScore: validated.physicalScore ?? Number(athlete.physicalScore),
      academicScore: validated.academicScore ?? Number(athlete.academicScore),
      socialScore: validated.socialScore ?? Number(athlete.socialScore),
      evaluationScore: validated.evaluationScore ?? Number(athlete.evaluationScore),
    };

    // Calculate new composite and star rating
    const compositeScore = calculateCompositeScore(scores);
    const starRating = calculateStarRating(compositeScore);

    const updatedAthlete = await prisma.athlete.update({
      where: { id: athleteId },
      data: {
        performanceScore: scores.performanceScore,
        physicalScore: scores.physicalScore,
        academicScore: scores.academicScore,
        socialScore: scores.socialScore,
        evaluationScore: scores.evaluationScore,
        compositeScore,
        starRating,
      },
    });

    return NextResponse.json({
      athlete: updatedAthlete,
      ratingUpdate: {
        compositeScore,
        starRating,
      },
    });
  } catch (error) {
    if (error instanceof Error && error.name === "ZodError") {
      return NextResponse.json(
        { error: "Validation failed", details: error },
        { status: 400 }
      );
    }

    console.error("Error updating ratings:", error);
    return NextResponse.json(
      { error: "Failed to update ratings" },
      { status: 500 }
    );
  }
}
