const stats = [
  {
    number: "25K+",
    label: "Active Students",
  },
  {
    number: "120+",
    label: "AI Courses",
  },
  {
    number: "500+",
    label: "Industry Projects",
  },
  {
    number: "95%",
    label: "Placement Rate",
  },
];

export default function Stats() {
  return (
    <section className="bg-slate-900 py-24">
      <div className="mx-auto max-w-7xl px-6">

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">

          {stats.map((stat) => (
            <div
              key={stat.label}
              className="rounded-3xl border border-slate-800 bg-slate-950 p-10 text-center transition duration-300 hover:-translate-y-2 hover:border-cyan-500 hover:shadow-xl hover:shadow-cyan-500/10"
            >
              <h2 className="bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500 bg-clip-text text-5xl font-extrabold text-transparent">
                {stat.number}
              </h2>

              <p className="mt-4 text-lg text-slate-400">
                {stat.label}
              </p>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
}