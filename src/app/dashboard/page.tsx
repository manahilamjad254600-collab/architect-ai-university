import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import prisma from "@/lib/prisma";
import { redirect } from "next/navigation";
import {
  BookOpen,
  Trophy,
  Clock,
  Brain,
} from "lucide-react";


export default async function DashboardPage() {

  const session = await getServerSession(authOptions);


  if (!session?.user?.id) {
    redirect("/login");
  }


  const user = await prisma.user.findUnique({
    where: {
      id: session.user.id,
    },
    include: {
  enrollments: {
    include: {
      course: {
        include: {
          lessons: {
            orderBy: {
              order: "asc",
            },
          },
        },
      },
    },
  },
},
  });


  if (!user) {
    redirect("/login");
  }


  const courses = user.enrollments;


  return (

    <main className="min-h-screen bg-slate-950 px-6 py-12 text-white">

      <div className="mx-auto max-w-6xl">


        <div>

          <h1 className="text-4xl font-extrabold">
            Welcome back, {user.name || "Student"} 👋
          </h1>

          <p className="mt-3 text-slate-400">
            Continue your AI learning journey at ArchitectAI University.
          </p>

        </div>



        <div className="mt-10 grid gap-6 md:grid-cols-4">


          <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6">
            <BookOpen className="text-cyan-400"/>

            <h2 className="mt-4 text-3xl font-bold">
              {courses.length}
            </h2>

            <p className="text-slate-400">
              Enrolled Courses
            </p>
          </div>



          <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6">
            <Brain className="text-purple-400"/>

            <h2 className="mt-4 text-3xl font-bold">
              0%
            </h2>

            <p className="text-slate-400">
              AI Progress
            </p>
          </div>



          <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6">
            <Clock className="text-green-400"/>

            <h2 className="mt-4 text-3xl font-bold">
              0h
            </h2>

            <p className="text-slate-400">
              Learning Time
            </p>
          </div>



          <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6">
            <Trophy className="text-yellow-400"/>

            <h2 className="mt-4 text-3xl font-bold">
              0
            </h2>

            <p className="text-slate-400">
              Certificates
            </p>
          </div>


        </div>



        <div className="mt-12 rounded-3xl border border-slate-800 bg-slate-900 p-8">


          <h2 className="text-2xl font-bold">
            Your Learning Space
          </h2>


          {courses.length === 0 ? (

            <p className="mt-3 text-slate-400">
              You are not enrolled in any courses yet.
            </p>

          ) : (

            <div className="mt-6 grid gap-4 md:grid-cols-2">

              {courses.map((item) => (

<div
key={item.id}
className="overflow-hidden rounded-2xl border border-slate-800 bg-slate-950"
>

{item.course.image && (
<img
src={item.course.image}
alt={item.course.title}
className="h-48 w-full object-cover"
/>
)}


<div className="p-5">

<h3 className="text-xl font-bold">
  {item.course.title}
</h3>

<p className="mt-2 text-slate-400">
  {item.course.description}
</p>

<div className="mt-6 space-y-3">
  {item.course.lessons.length === 0 ? (
    <p className="text-slate-500">
      No lessons available.
    </p>
  ) : (
    item.course.lessons.map((lesson) => (
      <a
        key={lesson.id}
        href={`/lesson/${lesson.id}`}
        className="block rounded-lg border border-slate-700 bg-slate-800 p-3 hover:border-cyan-500 hover:bg-slate-700 transition"
      >
        Lesson {lesson.order}: {lesson.title}
      </a>
    ))
  )}
</div>


<div className="mt-4 flex justify-between text-sm">

<span className="text-cyan-400">
{item.course.level}
</span>


<span className="text-slate-400">
{item.course.duration}
</span>

</div>


<a
href={`/programs/${item.course.id}`}
className="mt-5 inline-block rounded-lg bg-blue-600 px-5 py-2 font-semibold hover:bg-blue-700"
>
Continue Learning →
</a>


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