import {
  BriefcaseBusiness,
  Cpu,
  Globe,
  Shield,
  Code2,
  Brain,
} from "lucide-react";

const companies = [
  { name: "OpenAI", icon: Brain },
  { name: "Google AI", icon: Globe },
  { name: "Microsoft", icon: Cpu },
  { name: "NVIDIA", icon: Shield },
  { name: "Meta", icon: Code2 },
  { name: "Amazon", icon: BriefcaseBusiness },
];

export default function Companies() {
  return (
    <section className="bg-slate-950 py-24">
      <div className="mx-auto max-w-7xl px-6">

        <div className="text-center">

          <span className="rounded-full border border-cyan-500/30 bg-cyan-500/10 px-4 py-2 text-cyan-400">
            Career Opportunities
          </span>

          <h2 className="mt-6 text-5xl font-bold text-white">
            Learn Skills Used By Top Companies
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-slate-400">
            Our curriculum is designed around the technologies and
            workflows used by leading AI and software companies.
          </p>

        </div>

        <div className="mt-16 grid gap-8 grid-cols-2 md:grid-cols-3 lg:grid-cols-6">

          {companies.map((company) => {
            const Icon = company.icon;

            return (
              <div
                key={company.name}
                className="rounded-2xl border border-slate-800 bg-slate-900 p-8 transition duration-300 hover:border-cyan-500 hover:-translate-y-2"
              >
                <Icon
                  size={42}
                  className="mx-auto text-cyan-400"
                />

                <h3 className="mt-5 text-center text-white font-semibold">
                  {company.name}
                </h3>

              </div>
            );
          })}

        </div>

      </div>
    </section>
  );
}