"use client";

import { useMemo, useState } from "react";

const roadmapData = {
  architecture: [
    "Learn Design Principles",
    "Master AutoCAD",
    "Learn Revit",
    "Build 5 Portfolio Projects",
    "Complete Internship",
    "Prepare Professional Portfolio",
  ],
  interior: [
    "Color Theory",
    "SketchUp",
    "3ds Max",
    "Furniture Design",
    "Interior Portfolio",
    "Client Projects",
  ],
  landscape: [
    "Landscape Planning",
    "GIS Basics",
    "Plant Selection",
    "Sustainable Design",
    "Urban Parks",
    "Professional Portfolio",
  ],
};

export default function CareerPage() {
  const [program, setProgram] = useState("architecture");
  const [level, setLevel] = useState("Beginner");
  const [goal, setGoal] = useState("Architect");
  const [generated, setGenerated] = useState(false);

  const roadmap = useMemo(() => {
    return roadmapData[program as keyof typeof roadmapData];
  }, [program]);

  return (
    <main className="mx-auto max-w-7xl px-6 py-20">
      <div className="text-center">
        <p className="font-semibold uppercase tracking-widest text-[#C8A96A]">
          AI Career Roadmap
        </p>

        <h1 className="mt-4 text-5xl font-black text-white">
          Build Your Future
        </h1>

        <p className="mt-6 text-slate-400">
          Select your interests and generate a personalized roadmap.
        </p>
      </div>

      <div className="mt-12 grid gap-8 lg:grid-cols-2">
        <div className="rounded-3xl border border-white/10 bg-white/5 p-8">
          <label className="mb-2 block text-white">Program</label>

          <select
            value={program}
            onChange={(e) => setProgram(e.target.value)}
            className="mb-6 w-full rounded-xl bg-[#111827] p-4 text-white"
          >
            <option value="architecture">Architecture</option>
            <option value="interior">Interior Design</option>
            <option value="landscape">Landscape Architecture</option>
          </select>

          <label className="mb-2 block text-white">
            Experience Level
          </label>

          <select
            value={level}
            onChange={(e) => setLevel(e.target.value)}
            className="mb-6 w-full rounded-xl bg-[#111827] p-4 text-white"
          >
            <option>Beginner</option>
            <option>Intermediate</option>
            <option>Advanced</option>
          </select>

          <label className="mb-2 block text-white">
            Career Goal
          </label>

          <input
            value={goal}
            onChange={(e) => setGoal(e.target.value)}
            className="mb-8 w-full rounded-xl bg-[#111827] p-4 text-white"
          />

          <button
            onClick={() => setGenerated(true)}
            className="w-full rounded-xl bg-[#C8A96A] py-4 font-bold text-black transition hover:scale-[1.02]"
          >
            Generate Roadmap
          </button>
        </div>

        <div className="rounded-3xl border border-white/10 bg-white/5 p-8">
          {!generated ? (
            <p className="text-slate-400">
              Generate your roadmap to see personalized milestones.
            </p>
          ) : (
            <>
              <h2 className="text-2xl font-bold text-white">
                {goal} Roadmap
              </h2>

              <p className="mt-2 text-slate-400">
                Level: {level}
              </p>

              <div className="mt-8 space-y-4">
                {roadmap.map((step, index) => (
                  <div
                    key={step}
                    className="flex items-center gap-4 rounded-xl border border-white/10 bg-[#111827] p-4"
                  >
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#C8A96A] font-bold text-black">
                      {index + 1}
                    </div>

                    <span className="text-white">{step}</span>
                  </div>
                ))}
              </div>
            </>
          )}
        </div>
      </div>
    </main>
  );
}