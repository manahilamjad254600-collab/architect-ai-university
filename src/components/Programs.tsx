import Link from "next/link";
import {
  Brain,
  Code2,
  Database,
  Bot,
  ArrowRight,
  Shield,
} from "lucide-react";

const programs = [
  {
    title: "Artificial Intelligence",
    icon: Brain,
    color: "text-cyan-400",
    description:
      "Learn Machine Learning, Deep Learning, NLP, and Computer Vision.",
  },
  {
    title: "Full Stack AI Development",
    icon: Code2,
    color: "text-blue-400",
    description:
      "Build modern AI web applications using Next.js, TypeScript, and Prisma.",
  },
  {
    title: "Data Science",
    icon: Database,
    color: "text-purple-400",
    description:
      "Master SQL, Python, Pandas, NumPy, and real-world analytics.",
  },
  {
    title: "Generative AI",
    icon: Bot,
    color: "text-pink-400",
    description:
      "Create ChatGPT-style apps, AI assistants, and intelligent automation.",
  },
  {
    title: "Cyber Security",
    icon: Shield,
    color: "text-green-400",
    description:
      "Learn secure coding, authentication, APIs, and cloud security.",
  },
];

export default function Programs() {
  return (
    <section className="bg-slate-950 py-24">
      <div className="mx-auto max-w-7xl px-6">

        <div className="text-center">
          <h2 className="text-5xl font-bold text-white">
            Popular Programs
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-slate-400">
            Choose from industry-focused AI programs designed to prepare you
            for modern software and AI careers.
          </p>
        </div>

        <div className="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-3">

          {programs.map((program) => {
            const Icon = program.icon;

            return (
              <div
                key={program.title}
                className="group rounded-3xl border border-slate-800 bg-slate-900 p-8 transition duration-300 hover:border-blue-500 hover:shadow-2xl hover:shadow-blue-500/10"
              >
                <Icon
                  className={`${program.color} transition group-hover:scale-110`}
                  size={48}
                />

                <h3 className="mt-6 text-2xl font-bold text-white">
                  {program.title}
                </h3>

                <p className="mt-4 text-slate-400">
                  {program.description}
                </p>

                <Link
                  href="/programs"
                  className="mt-8 inline-flex items-center gap-2 text-blue-400 transition hover:text-cyan-300"
                >
                  Learn More
                  <ArrowRight size={18} />
                </Link>
              </div>
            );
          })}

        </div>
      </div>
    </section>
  );
}