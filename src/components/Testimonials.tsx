import { Star } from "lucide-react";

const testimonials = [
  {
    name: "Sarah Ahmed",
    role: "AI Engineer",
    company: "TechVision",
    review:
      "ArchitectAI completely changed my career. The hands-on AI projects helped me land my first AI engineering job.",
  },
  {
    name: "Ali Hassan",
    role: "Machine Learning Engineer",
    company: "InnovateX",
    review:
      "The AI mentor and project-based learning gave me confidence to build real-world applications.",
  },
  {
    name: "Fatima Khan",
    role: "Full Stack AI Developer",
    company: "FutureSoft",
    review:
      "The structured roadmap, expert guidance, and portfolio projects made my learning journey enjoyable.",
  },
];

export default function Testimonials() {
  return (
    <section className="bg-slate-950 py-24">
      <div className="mx-auto max-w-7xl px-6">

        <div className="text-center">

          <h2 className="text-5xl font-bold text-white">
            Student Success Stories
          </h2>

          <p className="mt-5 text-slate-400">
            Thousands of learners have started successful careers after
            studying with ArchitectAI University.
          </p>

        </div>

        <div className="mt-16 grid gap-8 md:grid-cols-3">

          {testimonials.map((student) => (
            <div
              key={student.name}
              className="rounded-3xl border border-slate-800 bg-slate-900 p-8 transition hover:border-blue-500"
            >
              <div className="mb-5 flex gap-1">
                {Array.from({ length: 5 }).map((_, index) => (
                  <Star
                    key={index}
                    className="fill-yellow-400 text-yellow-400"
                    size={18}
                  />
                ))}
              </div>

              <p className="leading-8 text-slate-300">
                "{student.review}"
              </p>

              <div className="mt-8">

                <h3 className="text-xl font-bold text-white">
                  {student.name}
                </h3>

                <p className="text-slate-400">
                  {student.role}
                </p>

                <p className="text-blue-400">
                  {student.company}
                </p>

              </div>

            </div>
          ))}

        </div>

      </div>
    </section>
  );
}