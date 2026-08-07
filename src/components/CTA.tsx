import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";

export default function CTA() {
  return (
    <section className="relative overflow-hidden bg-slate-950 py-28">

      {/* Background Glow */}
      <div className="absolute inset-0">
        <div className="absolute left-1/2 top-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-blue-600/20 blur-3xl" />
        <div className="absolute right-0 top-0 h-80 w-80 rounded-full bg-purple-600/20 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-5xl px-6">

        <div className="rounded-3xl border border-slate-800 bg-slate-900/80 p-12 text-center backdrop-blur">

          <div className="inline-flex items-center gap-2 rounded-full border border-cyan-500/30 bg-cyan-500/10 px-4 py-2 text-cyan-400">
            <Sparkles size={16} />
            Join the Future of AI Education
          </div>

          <h2 className="mt-8 text-5xl font-extrabold text-white">
            Start Your AI Journey Today
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-slate-400">
            Learn Artificial Intelligence, build real-world projects,
            earn certificates, and prepare for a successful technology career.
          </p>

          <div className="mt-10 flex flex-wrap justify-center gap-5">

            <Link
              href="/signup"
              className="rounded-xl bg-blue-600 px-8 py-4 font-semibold text-white transition hover:bg-blue-700"
            >
              Enroll Now
            </Link>

            <Link
              href="/programs"
              className="flex items-center gap-2 rounded-xl border border-slate-700 px-8 py-4 text-white transition hover:bg-slate-800"
            >
              View Programs
              <ArrowRight size={18} />
            </Link>

          </div>

        </div>

      </div>

    </section>
  );
}