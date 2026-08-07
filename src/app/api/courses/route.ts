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

    const formData = await request.formData();

    const title = formData.get("title") as string;
    const slug = formData.get("slug") as string;
    const description = formData.get("description") as string;
    const category = formData.get("category") as string;
    const level = formData.get("level") as string;
    const duration = formData.get("duration") as string;
    const instructor = formData.get("instructor") as string;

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

    return NextResponse.redirect(
      new URL("/admin", request.url)
    );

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