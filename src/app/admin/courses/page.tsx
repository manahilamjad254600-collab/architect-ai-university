import { prisma } from "@/lib/prisma";
import { redirect } from "next/navigation";
import { getServerSession } from "next-auth";
import { authOptions } from "@/auth";

export default async function AdminCoursesPage() {

  const session = await getServerSession(authOptions);

  if (!session?.user?.email) {
    redirect("/login");
  }


  const user = await prisma.user.findUnique({
    where: {
      email: session.user.email,
    },
  });


  if (user?.role !== "ADMIN") {
    redirect("/");
  }


  const courses = await prisma.course.findMany({
    orderBy: {
      createdAt: "desc",
    },
  });


  return (
    <main className="min-h-screen bg-slate-950 text-white p-10">

      <div className="flex justify-between items-center mb-8">

        <h1 className="text-4xl font-bold">
          Manage Courses
        </h1>

        <a
          href="/admin/courses/new"
          className="bg-cyan-600 px-5 py-3 rounded-lg"
        >
          Add Course
        </a>

      </div>


      <div className="grid gap-5">

        {courses.map((course) => (

          <div
            key={course.id}
            className="bg-slate-900 rounded-xl p-6 flex justify-between"
          >

            <div>

              <h2 className="text-2xl font-bold">
                {course.title}
              </h2>

              <p className="text-slate-400">
                {course.category} • {course.level}
              </p>

              <p className="mt-2">
                {course.description}
              </p>

            </div>


            <form
              action={`/api/admin/courses/${course.id}`}
              method="POST"
            >

              <button
                className="bg-red-600 px-4 py-2 rounded-lg"
              >
                Delete
              </button>

            </form>


          </div>

        ))}

      </div>

    </main>
  );
}