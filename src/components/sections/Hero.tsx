"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import {
  ArrowRight,
  Building2,
  Brain,
  GraduationCap,
} from "lucide-react";

export default function Hero() {
  return (
    <section className="relative overflow-hidden">
      {/* Background Glow */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute left-10 top-20 h-72 w-72 rounded-full bg-cyan-500/20 blur-3xl" />
        <div className="absolute right-10 top-40 h-80 w-80 rounded-full bg-violet-500/20 blur-3xl" />
        <div className="absolute bottom-10 left-1/2 h-96 w-96 -translate-x-1/2 rounded-full bg-amber-400/10 blur-3xl" />
      </div>

      {/* Blueprint Grid */}
      <div
        className="absolute inset-0 -z-20 opacity-10"
        style={{
          backgroundImage: `
            linear-gradient(rgba(255,255,255,0.15) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.15) 1px, transparent 1px)
          `,
          backgroundSize: "40px 40px",
        }}
      />

      <div className="mx-auto grid min-h-[85vh] max-w-7xl items-center gap-16 px-6 py-20 lg:grid-cols-2">
        {/* Left Side */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <span className="rounded-full border border-[#C8A96A]/30 bg-[#C8A96A]/10 px-4 py-2 text-sm text-[#C8A96A]">
            AI Powered Architecture Education
          </span>

          <h1 className="mt-8 text-5xl font-black leading-tight text-white md:text-7xl">
            Build the Future with
            <span className="block text-[#C8A96A]">
              ArchitectAI University
            </span>
          </h1>

          <p className="mt-8 max-w-xl text-lg leading-8 text-slate-400">
            Learn architecture with AI tutors, real-world projects,
            intelligent career roadmaps, and a powerful RAG assistant.
          </p>

          <div className="mt-10 flex flex-wrap gap-5">
            <Link
  href="/programs"
  className="flex items-center gap-2 rounded-xl bg-[#C8A96A] px-7 py-4 font-semibold text-black transition hover:scale-105"
>
  Explore Programs
  <ArrowRight size={18} />
</Link>

            <button className="rounded-xl border border-white/10 bg-white/5 px-7 py-4 text-white backdrop-blur-md">
              Talk with AI
            </button>
          </div>
        </motion.div>

        {/* Right Side */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="grid gap-6"
        >
          <div className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl">
            <Building2 className="mb-4 text-[#C8A96A]" size={40} />
            <h3 className="text-xl font-bold text-white">
              Real Architecture Projects
            </h3>
            <p className="mt-3 text-slate-400">
              Explore detailed case studies with project data, materials,
              sustainability scores and design concepts.
            </p>
          </div>

          <div className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl">
            <Brain className="mb-4 text-cyan-400" size={40} />
            <h3 className="text-xl font-bold text-white">
              AI RAG Assistant
            </h3>
            <p className="mt-3 text-slate-400">
              Upload PDFs and lecture notes to receive AI answers with citations.
            </p>
          </div>

          <div className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl">
            <GraduationCap className="mb-4 text-violet-400" size={40} />
            <h3 className="text-xl font-bold text-white">
              Career Roadmaps
            </h3>
            <p className="mt-3 text-slate-400">
              AI generates personalized learning paths with milestones,
              certifications and internships.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}