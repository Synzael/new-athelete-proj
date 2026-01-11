import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { getRatingBreakdown, getScoreContributions } from "@/services/rating.service";

interface RouteParams {
  params: Promise<{ athleteId: string }>;
}

export async function GET(req: NextRequest, { params }: RouteParams) {
  try {
    const { athleteId } = await params;

    const athlete = await prisma.athlete.findUnique({
      where: { id: athleteId },
      select: {
        id: true,
        userId: true,
        firstName: true,
        lastName: true,
        isPublic: true,
        performanceScore: true,
        physicalScore: true,
        academicScore: true,
        socialScore: true,
        evaluationScore: true,
        compositeScore: true,
        starRating: true,
      },
    });

    if (!athlete) {
      return NextResponse.json(
        { error: "Athlete not found" },
        { status: 404 }
      );
    }

    // Check if profile is public or if user is authorized
    const session = await getServerSession(authOptions);
    const isOwner = session?.user?.id === athlete.userId;
    const isAdmin = session?.user?.role === "ADMIN";

    if (!athlete.isPublic && !isOwner && !isAdmin) {
      return NextResponse.json(
        { error: "This profile is private" },
        { status: 403 }
      );
    }

    const scores = {
      performanceScore: Number(athlete.performanceScore),
      physicalScore: Number(athlete.physicalScore),
      academicScore: Number(athlete.academicScore),
      socialScore: Number(athlete.socialScore),
      evaluationScore: Number(athlete.evaluationScore),
    };

    const breakdown = getRatingBreakdown(scores);
    const contributions = getScoreContributions(scores);

    return NextResponse.json({
      athleteId: athlete.id,
      athleteName: `${athlete.firstName} ${athlete.lastName}`,
      breakdown,
      contributions,
    });
  } catch (error) {
    console.error("Error fetching rating breakdown:", error);
    return NextResponse.json(
      { error: "Failed to fetch rating breakdown" },
      { status: 500 }
    );
  }
}
