"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function NewCoursePage() {
  const router = useRouter();

  const [form, setForm] = useState({
    title: "",
    slug: "",
    description: "",
    category: "",
    level: "Beginner",
    duration: "",
    instructor: "",
  });

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    const res = await fetch("/api/admin/courses", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(form),
    });

    if (res.ok) {
      alert("Course created successfully!");
      router.push("/admin/courses");
    } else {
      alert("Failed to create course.");
    }
  }

  return (
    <main className="min-h-screen bg-slate-950 p-8 text-white">
      <div className="mx-auto max-w-3xl">

        <h1 className="mb-8 text-4xl font-bold">
          Add New Course
        </h1>

        <form
          onSubmit={handleSubmit}
          className="space-y-6 rounded-2xl bg-slate-900 p-8"
        >

          <input
            className="w-full rounded-lg bg-slate-800 p-3"
            placeholder="Course Title"
            onChange={(e) =>
              setForm({ ...form, title: e.target.value })
            }
          />

          <input
            className="w-full rounded-lg bg-slate-800 p-3"
            placeholder="Slug"
            onChange={(e) =>
              setForm({ ...form, slug: e.target.value })
            }
          />

          <textarea
            className="w-full rounded-lg bg-slate-800 p-3"
            placeholder="Description"
            rows={5}
            onChange={(e) =>
              setForm({
                ...form,
                description: e.target.value,
              })
            }
          />

          <input
            className="w-full rounded-lg bg-slate-800 p-3"
            placeholder="Category"
            onChange={(e) =>
              setForm({ ...form, category: e.target.value })
            }
          />

          <select
            className="w-full rounded-lg bg-slate-800 p-3"
            onChange={(e) =>
              setForm({ ...form, level: e.target.value })
            }
          >
            <option>Beginner</option>
            <option>Intermediate</option>
            <option>Advanced</option>
          </select>

          <input
            className="w-full rounded-lg bg-slate-800 p-3"
            placeholder="Duration"
            onChange={(e) =>
              setForm({ ...form, duration: e.target.value })
            }
          />

          <input
            className="w-full rounded-lg bg-slate-800 p-3"
            placeholder="Instructor"
            onChange={(e) =>
              setForm({
                ...form,
                instructor: e.target.value,
              })
            }
          />

          <button
            className="rounded-lg bg-cyan-600 px-6 py-3 hover:bg-cyan-500"
          >
            Create Course
          </button>

        </form>

      </div>
    </main>
  );
}