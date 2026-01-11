import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function GET() {
  try {
    const session = await getServerSession(authOptions);

    if (!session?.user) {
      return NextResponse.json(
        { error: "Unauthorized" },
        { status: 401 }
      );
    }

    const athlete = await prisma.athlete.findUnique({
      where: { userId: session.user.id },
      include: {
        user: {
          select: {
            email: true,
            firstName: true,
            lastName: true,
          },
        },
        performanceStats: {
          orderBy: { createdAt: "desc" },
        },
        videos: {
          orderBy: { createdAt: "desc" },
        },
      },
    });

    if (!athlete) {
      return NextResponse.json(
        { error: "Athlete profile not found", hasProfile: false },
        { status: 404 }
      );
    }

    return NextResponse.json({ athlete, hasProfile: true });
  } catch (error) {
    console.error("Error fetching own athlete profile:", error);
    return NextResponse.json(
      { error: "Failed to fetch athlete profile" },
      { status: 500 }
    );
  }
}
