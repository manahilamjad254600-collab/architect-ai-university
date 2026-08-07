import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getServerSession } from "next-auth";
import { authOptions } from "@/auth";

export async function POST(request: Request) {
  try {
    const session = await getServerSession(authOptions);

    if (!session?.user?.email) {
      return NextResponse.json(
        { error: "Unauthorized" },
        { status: 401 }
      );
    }

    const user = await prisma.user.findUnique({
      where: {
        email: session.user.email,
      },
    });

    if (user?.role !== "ADMIN") {
      return NextResponse.json(
        { error: "Forbidden" },
        { status: 403 }
      );
    }

    const body = await request.json();

const {
  title,
  slug,
  description,
  category,
  level,
  duration,
  instructor,
} = body;

    const course = await prisma.course.create({
      data: {
        title,
        slug,
        description,
        category,
        level,
        duration,
        instructor,
      },
    });

    return NextResponse.json({
  success: true,
  course,
});
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        error: "Failed to create course",
      },
      {
        status: 500,
      }
    );
  }
}