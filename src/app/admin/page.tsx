import { prisma } from "@/lib/prisma";
import { redirect } from "next/navigation";
import { getServerSession } from "next-auth";
import { authOptions } from "@/auth";

export default async function AdminPage() {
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

  const users = await prisma.user.count();
  const courses = await prisma.course.count();
  const lessons = await prisma.lesson.count();

  return (
    <main className="min-h-screen bg-slate-950 text-white p-10">
      <h1 className="text-4xl font-bold mb-8">
        Admin Dashboard
      </h1>

      <div className="grid md:grid-cols-3 gap-6">

        <div className="bg-slate-900 p-6 rounded-xl">
          <h2 className="text-xl">Users</h2>
          <p className="text-4xl font-bold mt-3">
            {users}
          </p>
        </div>

        <div className="bg-slate-900 p-6 rounded-xl">
          <h2 className="text-xl">Courses</h2>
          <p className="text-4xl font-bold mt-3">
            {courses}
          </p>
        </div>

        <div className="bg-slate-900 p-6 rounded-xl">
          <h2 className="text-xl">Lessons</h2>
          <p className="text-4xl font-bold mt-3">
            {lessons}
          </p>
        </div>

      </div>

      <div className="mt-10">
        <a
          href="/admin/courses"
          className="bg-blue-600 px-6 py-3 rounded-lg"
        >
          Create New Course
        </a>
      </div>
    </main>
  );
}