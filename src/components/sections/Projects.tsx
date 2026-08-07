import Image from "next/image";
import { projects } from "@/data/projects";
import Link from "next/link";

export default function Projects() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-24">
      <div className="text-center">
        <p className="text-[#C8A96A] font-semibold uppercase tracking-widest">
          Featured Projects
        </p>

        <h2 className="mt-4 text-4xl font-black text-white">
          Explore Real Architectural Projects
        </h2>
      </div>

      <div className="mt-16 grid gap-8 lg:grid-cols-3">
        {projects.map((project) => (
          <div
            key={project.id}
            className="overflow-hidden rounded-3xl border border-white/10 bg-white/5"
          >
            <div className="relative h-64">
              <Image
                src={project.image}
                alt={project.title}
                fill
                className="object-cover"
              />
            </div>

            <div className="p-6">
              <h3 className="text-2xl font-bold text-white">
                {project.title}
              </h3>

              <p className="mt-3 text-slate-400">
                {project.description}
              </p>

              <div className="mt-6 space-y-2 text-sm text-slate-300">
                <p>📍 {project.location}</p>
                <p>🏢 {project.category}</p>
                <p>🌱 {project.sustainability}</p>
                <p>📐 {project.area}</p>
              </div>

              <Link
  href={`/projects/${project.id}`}
  className="mt-8 inline-block rounded-xl bg-[#C8A96A] px-6 py-3 font-semibold text-black transition hover:scale-105"
>
  View Project
</Link>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}