import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  // ---------------- AI Fundamentals ----------------

  const aiCourse = await prisma.course.upsert({
    where: {
      slug: "ai-fundamentals",
    },
    update: {},
    create: {
      title: "AI Fundamentals",
      slug: "ai-fundamentals",
      description: "Learn Artificial Intelligence basics",
      category: "AI",
      level: "Beginner",
      duration: "6 Weeks",
      instructor: "ArchitectAI",
    },
  });

  // ---------------- Machine Learning ----------------

  const mlCourse = await prisma.course.upsert({
    where: {
      slug: "machine-learning",
    },
    update: {},
    create: {
      title: "Machine Learning Masterclass",
      slug: "machine-learning",
      description: "Learn ML algorithms and models",
      category: "AI",
      level: "Intermediate",
      duration: "8 Weeks",
      instructor: "ArchitectAI",
    },
  });

  // ---------------- AI Lessons ----------------

  await prisma.lesson.createMany({
    data: [
      {
        title: "Introduction to Artificial Intelligence",
        order: 1,
        courseId: aiCourse.id,
      },
      {
        title: "History of AI",
        order: 2,
        courseId: aiCourse.id,
      },
      {
        title: "Machine Learning Basics",
        order: 3,
        courseId: aiCourse.id,
      },
    ],
    skipDuplicates: true,
  });

  // ---------------- ML Lessons ----------------

  await prisma.lesson.createMany({
    data: [
      {
        title: "Introduction to Machine Learning",
        order: 1,
        courseId: mlCourse.id,
      },
      {
        title: "Supervised Learning",
        order: 2,
        courseId: mlCourse.id,
      },
      {
        title: "Neural Networks",
        order: 3,
        courseId: mlCourse.id,
      },
    ],
    skipDuplicates: true,
  });

  console.log("✅ Courses and lessons seeded successfully");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });