import { Brain, Code2, Cpu, GraduationCap, Sparkles, Rocket } from "lucide-react";

const skills = [
  "Next.js",
  "TypeScript",
  "React",
  "Prisma",
  "Neon PostgreSQL",
  "Tailwind CSS",
  "NextAuth",
  "Gemini AI",
  "OpenAI",
];

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-slate-950 text-white">
      <div className="mx-auto max-w-7xl px-6 py-20">

        <div className="text-center">
          <h1 className="text-5xl font-bold">
            About ArchitectAI
          </h1>

          <p className="mx-auto mt-6 max-w-3xl text-lg text-slate-400">
            ArchitectAI is an AI-powered learning platform designed to help
            students master Artificial Intelligence through practical projects,
            expert guidance, and modern technologies.
          </p>
        </div>

        <div className="mt-20 grid gap-8 md:grid-cols-3">

          <div className="rounded-3xl border border-slate-800 bg-slate-900 p-8">
            <Brain className="h-10 w-10 text-cyan-400" />
            <h2 className="mt-5 text-2xl font-bold">AI Education</h2>
            <p className="mt-3 text-slate-400">
              Learn modern Artificial Intelligence from beginner to advanced.
            </p>
          </div>

          <div className="rounded-3xl border border-slate-800 bg-slate-900 p-8">
            <Code2 className="h-10 w-10 text-cyan-400" />
            <h2 className="mt-5 text-2xl font-bold">Real Projects</h2>
            <p className="mt-3 text-slate-400">
              Build portfolio-ready AI applications using modern frameworks.
            </p>
          </div>

          <div className="rounded-3xl border border-slate-800 bg-slate-900 p-8">
            <Rocket className="h-10 w-10 text-cyan-400" />
            <h2 className="mt-5 text-2xl font-bold">Career Ready</h2>
            <p className="mt-3 text-slate-400">
              Gain practical skills that prepare you for AI industry careers.
            </p>
          </div>

        </div>

        <div className="mt-20">

          <h2 className="text-3xl font-bold">
            Technologies We Teach
          </h2>

          <div className="mt-8 flex flex-wrap gap-4">

            {skills.map((skill) => (
              <span
                key={skill}
                className="rounded-full bg-cyan-500/20 px-5 py-3 text-cyan-300"
              >
                {skill}
              </span>
            ))}

          </div>

        </div>

        <div className="mt-20 grid gap-8 md:grid-cols-3">

          <div className="rounded-3xl bg-slate-900 p-8 text-center">
            <GraduationCap className="mx-auto h-10 w-10 text-cyan-400" />
            <h3 className="mt-4 text-4xl font-bold">1000+</h3>
            <p className="mt-2 text-slate-400">Students</p>
          </div>

          <div className="rounded-3xl bg-slate-900 p-8 text-center">
            <Cpu className="mx-auto h-10 w-10 text-cyan-400" />
            <h3 className="mt-4 text-4xl font-bold">50+</h3>
            <p className="mt-2 text-slate-400">AI Projects</p>
          </div>

          <div className="rounded-3xl bg-slate-900 p-8 text-center">
            <Sparkles className="mx-auto h-10 w-10 text-cyan-400" />
            <h3 className="mt-4 text-4xl font-bold">4.9★</h3>
            <p className="mt-2 text-slate-400">Student Rating</p>
          </div>

        </div>

      </div>
    </main>
  );
}