"use client";

import Link from "next/link";
import {
  ArrowRight,
  Sparkles,
  BrainCircuit,
  ShieldCheck,
} from "lucide-react";

export default function Hero() {
  return (
    <section className="relative overflow-hidden">
      {/* Background Glow */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-1/2 top-20 h-96 w-96 -translate-x-1/2 rounded-full bg-cyan-500/10 blur-3xl" />
        <div className="absolute right-10 top-40 h-72 w-72 rounded-full bg-blue-500/10 blur-3xl" />
      </div>

      <div className="relative mx-auto flex max-w-7xl flex-col items-center px-6 py-28 text-center">
        <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-cyan-500/30 bg-cyan-500/10 px-4 py-2 text-sm text-cyan-300">
          <Sparkles className="h-4 w-4" />
          Next Generation AI Learning Platform
        </div>

        <h1 className="max-w-5xl text-5xl font-extrabold leading-tight md:text-7xl">
          Master
          <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
            {" "}Artificial Intelligence{" "}
          </span>
          Like a Professional
        </h1>

        <p className="mt-8 max-w-3xl text-lg leading-8 text-slate-400">
          Learn AI Engineering, Machine Learning, Robotics and Generative AI
          through real-world projects, interactive lessons and your own
          AI-powered mentor.
        </p>

        <div className="mt-10 flex flex-wrap justify-center gap-5">
          {/* Programs */}
          <Link
            href={{
              pathname: "/programs",
            }}
            className="flex items-center gap-2 rounded-xl bg-cyan-500 px-8 py-4 text-lg font-semibold transition hover:bg-cyan-400"
          >
            Explore Programs
            <ArrowRight className="h-5 w-5" />
          </Link>

          {/* AI Assistant */}
          <Link
            href={{
              pathname: "/dashboard/assistant",
            }}
            className="flex items-center gap-2 rounded-xl border border-slate-700 px-8 py-4 text-lg transition hover:border-cyan-500 hover:text-cyan-400"
          >
            <BrainCircuit className="h-5 w-5" />
            AI Assistant
          </Link>

          {/* Admin Dashboard */}
          <Link
            href={{
              pathname: "/admin",
            }}
            className="flex items-center gap-2 rounded-xl border border-purple-500/40 bg-purple-500/10 px-8 py-4 text-lg font-semibold text-purple-300 transition hover:border-purple-400 hover:bg-purple-500/20 hover:text-purple-200"
          >
            <ShieldCheck className="h-5 w-5" />
            Admin Dashboard
          </Link>
        </div>

        {/* Stats */}
        <div className="mt-20 grid w-full max-w-5xl grid-cols-2 gap-6 md:grid-cols-4">
          <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6">
            <h2 className="text-4xl font-bold text-cyan-400">50K+</h2>
            <p className="mt-2 text-slate-400">Students</p>
          </div>

          <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6">
            <h2 className="text-4xl font-bold text-green-400">120+</h2>
            <p className="mt-2 text-slate-400">AI Courses</p>
          </div>

          <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6">
            <h2 className="text-4xl font-bold text-yellow-400">4.9★</h2>
            <p className="mt-2 text-slate-400">Student Rating</p>
          </div>

          <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6">
            <h2 className="text-4xl font-bold text-purple-400">24/7</h2>
            <p className="mt-2 text-slate-400">AI Mentor</p>
          </div>
        </div>
      </div>
    </section>
  );
}

