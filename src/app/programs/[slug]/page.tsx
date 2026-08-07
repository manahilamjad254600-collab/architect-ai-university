import prisma from "@/lib/prisma";
import { notFound } from "next/navigation";
import Link from "next/link";

interface Props {
  params: Promise<{
    slug: string;
  }>;
}

export default async function CoursePage({ params }: Props) {
  const { slug } = await params;

  const course = await prisma.course.findUnique({
    where: {
      slug,
    },
    include: {
      lessons: {
        orderBy: {
          order: "asc",
        },
      },
    },
  });

  if (!course) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-slate-950 px-6 py-12 text-white">
      <div className="mx-auto max-w-5xl">
        <Link
          href="/programs"
          className="text-cyan-400 transition hover:text-cyan-300"
        >
          ← Back to Programs
        </Link>

        <div className="mt-8">
          <h1 className="text-5xl font-bold">
            {course.title}
          </h1>

          <p className="mt-4 text-slate-400">
            {course.description}
          </p>

          <div className="mt-6 flex flex-wrap gap-4">
            <span className="rounded-full bg-cyan-600 px-4 py-2">
              {course.category}
            </span>

            <span className="rounded-full bg-purple-600 px-4 py-2">
              {course.level}
            </span>

            <span className="rounded-full bg-green-600 px-4 py-2">
              {course.duration}
            </span>
          </div>
        </div>

        <div className="mt-12">
          <h2 className="text-3xl font-bold">
            Course Lessons
          </h2>

          {course.lessons.length === 0 ? (
            <p className="mt-5 text-slate-400">
              No lessons added yet.
            </p>
          ) : (
            <div className="mt-8 space-y-4">
              {course.lessons.map((lesson, index) => (
                <div
                  key={lesson.id}
                  className="rounded-xl border border-slate-800 bg-slate-900 p-5"
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-cyan-400">
                        Lesson {index + 1}
                      </p>

                      <h3 className="mt-1 text-xl font-bold">
                        {lesson.title}
                      </h3>
                    </div>

                    <Link
                      href={`/lessons/${lesson.id}`}
                      className="rounded-lg bg-cyan-600 px-4 py-2 font-medium transition hover:bg-cyan-500"
                    >
                      Start Lesson
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </main>
  );
}