import {
  Building2,
  PencilRuler,
  Trees,
  HardHat,
} from "lucide-react";

const programs = [
  {
    title: "Architecture",
    description:
      "Learn architectural design, planning, sustainability and digital modelling.",
    icon: Building2,
  },
  {
    title: "Interior Design",
    description:
      "Create functional and beautiful interior spaces using modern design principles.",
    icon: PencilRuler,
  },
  {
    title: "Landscape Architecture",
    description:
      "Design outdoor environments, parks, green cities and ecological spaces.",
    icon: Trees,
  },
  {
    title: "Construction Management",
    description:
      "Manage large construction projects using BIM, AI and smart technologies.",
    icon: HardHat,
  },
];

export default function Programs() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-24">
      <div className="text-center">
        <p className="text-[#C8A96A] font-semibold uppercase tracking-widest">
          Academic Programs
        </p>

        <h2 className="mt-4 text-4xl font-black text-white md:text-5xl">
          Learn from Industry Experts
        </h2>

        <p className="mx-auto mt-6 max-w-2xl text-slate-400">
          Explore innovative architecture programs powered by artificial
          intelligence, sustainability, and real-world practice.
        </p>
      </div>

      <div className="mt-16 grid gap-8 md:grid-cols-2 xl:grid-cols-4">
        {programs.map((program) => {
          const Icon = program.icon;

          return (
            <div
              key={program.title}
              className="group rounded-3xl border border-white/10 bg-white/5 p-8 transition-all duration-300 hover:-translate-y-2 hover:border-[#C8A96A]/50 hover:bg-white/10"
            >
              <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#C8A96A]/10">
                <Icon className="text-[#C8A96A]" size={34} />
              </div>

              <h3 className="text-2xl font-bold text-white">
                {program.title}
              </h3>

              <p className="mt-4 leading-7 text-slate-400">
                {program.description}
              </p>

              <button className="mt-8 text-[#C8A96A] transition group-hover:translate-x-2">
                Learn More →
              </button>
            </div>
          );
        })}
      </div>
    </section>
  );
}