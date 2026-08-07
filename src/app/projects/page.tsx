import Image from "next/image";
import { Globe, ExternalLink } from "lucide-react";

const projects = [
  {
    title: "ArchitectAI University",
    description:
      "A complete AI-powered learning platform built with Next.js, Prisma, Neon, NextAuth, Tailwind CSS, and Gemini AI.",
    image: "/images/projects/architectai.jpg",
    technologies: [
      "Next.js",
      "TypeScript",
      "Prisma",
      "Neon",
      "Gemini AI",
    ],
    github: "#",
    demo: "#",
  },
  {
    title: "AI Resume Builder",
    description:
      "Generate professional resumes instantly using Artificial Intelligence.",
    image: "/images/projects/resume-ai.jpg",
    technologies: [
      "Next.js",
      "OpenAI",
      "Tailwind CSS",
    ],
    github: "#",
    demo: "#",
  },
  {
    title: "AI Image Generator",
    description:
      "Generate beautiful AI-powered artwork and illustrations from text prompts.",
    image: "/images/projects/image-generator.jpg",
    technologies: [
      "Next.js",
      "Gemini",
      "Cloudinary",
    ],
    github: "#",
    demo: "#",
  },
  {
    title: "AI Portfolio Generator",
    description:
      "Create stunning developer portfolios automatically using AI.",
    image: "/images/projects/portfolio-ai.jpg",
    technologies: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
    ],
    github: "#",
    demo: "#",
  },
];

export default function ProjectsPage() {
  return (
    <main className="min-h-screen bg-slate-950 px-6 py-16">
      <div className="mx-auto max-w-7xl">

        <div className="text-center">
          <h1 className="text-5xl font-bold text-white">
            AI Projects
          </h1>

          <p className="mt-4 text-slate-400 text-lg">
            Real-world AI applications built with modern technologies.
          </p>
        </div>

        <div className="mt-14 grid gap-8 md:grid-cols-2">

          {projects.map((project) => (
            <div
              key={project.title}
              className="overflow-hidden rounded-3xl border border-slate-800 bg-slate-900 transition hover:-translate-y-2 hover:border-cyan-500"
            >
              <Image
                src={project.image}
                alt={project.title}
                width={800}
                height={500}
                className="h-64 w-full object-cover"
              />

              <div className="p-6">

                <h2 className="text-2xl font-bold text-white">
                  {project.title}
                </h2>

                <p className="mt-3 text-slate-400">
                  {project.description}
                </p>

                <div className="mt-5 flex flex-wrap gap-2">

                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full bg-cyan-500/20 px-3 py-1 text-sm text-cyan-300"
                    >
                      {tech}
                    </span>
                  ))}

                </div>

                <div className="mt-6 flex gap-4">

                  <a
                    href={project.github}
                    className="flex items-center gap-2 rounded-xl border border-slate-700 px-5 py-3 text-white hover:bg-slate-800"
                  >
                    <Globe size={18} />
                    GitHub
                  </a>

                  <a
                    href={project.demo}
                    className="flex items-center gap-2 rounded-xl bg-cyan-500 px-5 py-3 text-white hover:bg-cyan-400"
                  >
                    <ExternalLink size={18} />
                    Live Demo
                  </a>

                </div>

              </div>

            </div>
          ))}

        </div>

      </div>
    </main>
  );
}