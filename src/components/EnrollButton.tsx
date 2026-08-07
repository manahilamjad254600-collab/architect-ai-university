"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight } from "lucide-react";

export default function EnrollButton({
  courseId,
}: {
  courseId: string;
}) {

  const router = useRouter();
  const [loading, setLoading] = useState(false);


  async function enroll() {

    setLoading(true);

    const res = await fetch("/api/enroll", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        courseId,
      }),
    });


    const data = await res.json();


    if (res.status === 401) {
      router.push("/login");
      return;
    }


    if (res.ok) {
      alert("Enrollment successful 🎉");
      router.push("/dashboard");
    } else {
      alert(data.message);
    }


    setLoading(false);
  }


  return (
    <button
      onClick={enroll}
      disabled={loading}
      className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 py-3 font-semibold text-white transition hover:from-cyan-400 hover:to-blue-500"
    >
      {loading ? "Enrolling..." : "Enroll Now"}
      <ArrowRight className="h-4 w-4" />
    </button>
  );
}