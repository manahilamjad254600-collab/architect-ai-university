export default function Stats() {
  const stats = [
    {
      value: "15K+",
      label: "Students",
    },
    {
      value: "300+",
      label: "Projects",
    },
    {
      value: "120+",
      label: "Faculty",
    },
    {
      value: "98%",
      label: "Placement Rate",
    },
  ];

  return (
    <section className="mx-auto max-w-7xl px-6 py-20">
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <div
            key={stat.label}
            className="rounded-2xl border border-white/10 bg-white/5 p-8 text-center backdrop-blur-xl"
          >
            <h3 className="text-4xl font-black text-[#C8A96A]">
              {stat.value}
            </h3>

            <p className="mt-3 text-slate-400">
              {stat.label}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}