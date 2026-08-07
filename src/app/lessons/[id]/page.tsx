import prisma from "@/lib/prisma";
import { notFound } from "next/navigation";

interface Props {
  params: Promise<{
    id: string;
  }>;
}

export default async function LessonPage({ params }: Props) {
  const { id } = await params;

  const lesson = await prisma.lesson.findUnique({
    where: {
      id,
    },
    include: {
      course: true,
    },
  });

  if (!lesson) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-slate-950 text-white px-6 py-12">
      <div className="mx-auto max-w-5xl">

        <h1 className="text-4xl font-bold">
          {lesson.title}
        </h1>

        <p className="mt-3 text-slate-400">
          Course: {lesson.course.title}
        </p>

        <div className="mt-10 rounded-2xl border border-slate-800 bg-slate-900 p-8">

          {lesson.videoUrl ? (
            <iframe
              src={lesson.videoUrl}
              className="aspect-video w-full rounded-xl"
              allowFullScreen
            />
          ) : (
            <div className="flex h-80 items-center justify-center rounded-xl bg-slate-800">
              <p className="text-slate-400">
                Video not added yet.
              </p>
            </div>
          )}

        </div>

        <div className="mt-8 rounded-xl border border-slate-800 bg-slate-900 p-6">

          <h2 className="text-2xl font-bold">
            Lesson Notes
          </h2>

          <p className="mt-4 text-slate-400">
            Lesson content will appear here.
          </p>

        </div>

      </div>
    </main>
  );
}