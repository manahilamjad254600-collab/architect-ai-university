import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function POST(request: Request) {
  try {
    const body = await request.json();

    const { name, email, password, roll } = body;

    if (!name || !email || !password || roll) {
      return NextResponse.json(
        {
          message: "All fields are required",
        },
        {
          status: 400,
        }
      );
    }

    const existingUser = await prisma.user.findUnique({
      where: {
        email,
      },
    });

    if (existingUser) {
      return NextResponse.json(
        {
          message: "User already exists",
        },
        {
          status: 409,
        }
      );
    }

   const user = await prisma.user.create({
  data: {
    name,
    email,
    password,
    roll,
  },
});

    return NextResponse.json(
      {
        message: "User created successfully",
        user,
      },
      {
        status: 201,
      }
    );

  } catch (error) {
  console.error(error);

  return NextResponse.json(
    {
      message: "Something went wrong",
      error: String(error),
    },
    {
      status: 500,
    }
  );
}
}