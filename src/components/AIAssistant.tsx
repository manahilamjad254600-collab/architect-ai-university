import Link from "next/link";
import { Bot, Sparkles, BrainCircuit, ArrowRight } from "lucide-react";

export default function AIAssistant() {
  return (
    <section className="bg-slate-900 py-24">
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-6 lg:grid-cols-2">

        {/* Left */}

        <div>

          <div className="inline-flex items-center gap-2 rounded-full bg-blue-600/10 px-4 py-2 text-blue-400">
            <Sparkles size={16} />
            AI Powered Learning
          </div>

          <h2 className="mt-6 text-5xl font-bold text-white leading-tight">
            Meet Your Personal
            <span className="text-cyan-400"> AI Study Assistant</span>
          </h2>

          <p className="mt-6 text-lg leading-8 text-slate-400">
            Ask questions, generate project ideas, debug code, summarize
            lectures, prepare for interviews, and receive personalized learning
            guidance—all inside ArchitectAI University.
          </p>

          <div className="mt-10 space-y-4">

            <div className="flex items-center gap-3">
              <BrainCircuit className="text-cyan-400" />
              <span className="text-slate-300">
                Instant explanations for difficult topics
              </span>
            </div>

            <div className="flex items-center gap-3">
              <BrainCircuit className="text-cyan-400" />
              <span className="text-slate-300">
                AI-generated quizzes and assignments
              </span>
            </div>

            <div className="flex items-center gap-3">
              <BrainCircuit className="text-cyan-400" />
              <span className="text-slate-300">
                Personalized learning recommendations
              </span>
            </div>

          </div>

          <Link
            href="/dashboard"
            className="mt-10 inline-flex items-center gap-2 rounded-xl bg-blue-600 px-7 py-4 font-semibold text-white hover:bg-blue-700"
          >
            Try AI Assistant
            <ArrowRight size={18} />
          </Link>

        </div>

        {/* Right */}

        <div className="rounded-3xl border border-slate-800 bg-slate-950 p-10 shadow-2xl shadow-blue-500/10">

          <div className="flex items-center gap-4">
            <Bot className="text-cyan-400" size={40} />

            <div>
              <h3 className="text-2xl font-bold text-white">
                ArchitectAI Assistant
              </h3>

              <p className="text-slate-400">
                Online • Ready to help
              </p>
            </div>
          </div>

          <div className="mt-10 space-y-6">

            <div className="rounded-xl bg-slate-900 p-5 text-slate-300">
              How do I build a Machine Learning model?
            </div>

            <div className="rounded-xl bg-blue-600 p-5 text-white">
              I'll guide you step by step—from data preprocessing to training,
              evaluation, and deployment using Python.
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}