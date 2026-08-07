export const dynamic = "force-dynamic";
import prisma from "@/lib/prisma";
import CourseCard from "@/components/CourseCard";

export default async function ProgramsPage() {
  const courses = await prisma.course.findMany({
    orderBy: {
      createdAt: "desc",
    },
  });

  const imageMap: Record<string, string> = {
    "AI Engineering Masterclass":
      "/images/courses/ai-engineering.jpg.jpeg",

    "Generative AI Development":
      "/images/courses/generative-ai.jpg.jpeg",

    "Machine Learning Fundamentals":
      "/images/courses/machine-learning.jpg.jpeg",

    "AI Robotics":
      "/images/courses/ai-robotics.jpg.jpeg",
  };

  return (
    <main className="min-h-screen bg-slate-950 text-white">
      <div className="mx-auto max-w-7xl px-6 py-16">

        {/* Header */}

        <div className="text-center">

          <span className="rounded-full bg-cyan-500/20 px-4 py-2 text-sm font-semibold text-cyan-400">
            ArchitectAI University
          </span>

          <h1 className="mt-6 text-5xl font-extrabold">
            Explore AI Programs
          </h1>

          <p className="mx-auto mt-5 max-w-3xl text-lg text-slate-400">
            Learn Artificial Intelligence from beginner to professional level
            with real-world projects, expert instructors, and AI-powered
            mentorship.
          </p>

        </div>

        {/* Stats */}

        <div className="mt-12 grid gap-6 md:grid-cols-3">

          <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6 text-center">
            <h2 className="text-4xl font-bold text-cyan-400">
              {courses.length}+
            </h2>

            <p className="mt-2 text-slate-400">
              AI Courses
            </p>
          </div>

          <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6 text-center">
            <h2 className="text-4xl font-bold text-green-400">
              50K+
            </h2>

            <p className="mt-2 text-slate-400">
              Students
            </p>
          </div>

          <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6 text-center">
            <h2 className="text-4xl font-bold text-yellow-400">
              4.9★
            </h2>

            <p className="mt-2 text-slate-400">
              Average Rating
            </p>
          </div>

        </div>

        {/* Course Cards */}

        <div className="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-3">

          {courses.map((course, index) => (

            <CourseCard
              key={course.id}
              id={course.id}
              slug={course.slug}
              title={course.title}
              description={course.description}
              image={
                imageMap[course.title] ??
                "/images/courses/ai-engineering.jpg"
              }
              category={course.category}
              level={
                course.level as
                  | "Beginner"
                  | "Intermediate"
                  | "Advanced"
              }
              duration={course.duration}
              instructor={course.instructor}
              rating={4.8 + index * 0.05}
              students={15000 + index * 2500}
            />

          ))}

        </div>

      </div>
    </main>
  );
}