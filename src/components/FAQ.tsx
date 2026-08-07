"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";

const faqs = [
  {
    question: "What is ArchitectAI University?",
    answer:
      "ArchitectAI University is an AI-powered learning platform focused on practical projects, career readiness, and modern software development.",
  },
  {
    question: "Do I need programming experience?",
    answer:
      "No. We provide beginner-friendly learning paths as well as advanced AI programs.",
  },
  {
    question: "Will I receive certificates?",
    answer:
      "Yes. After successfully completing eligible programs, you'll receive a digital certificate.",
  },
  {
    question: "Are the projects real-world based?",
    answer:
      "Absolutely. Every major course includes practical portfolio projects designed to prepare you for industry work.",
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="bg-slate-900 py-24">
      <div className="mx-auto max-w-4xl px-6">

        <div className="text-center">
          <h2 className="text-5xl font-bold text-white">
            Frequently Asked Questions
          </h2>

          <p className="mt-5 text-slate-400">
            Everything you need to know before joining ArchitectAI University.
          </p>
        </div>

        <div className="mt-16 space-y-5">

          {faqs.map((faq, index) => (
            <div
              key={faq.question}
              className="rounded-2xl border border-slate-800 bg-slate-950"
            >
              <button
                onClick={() =>
                  setOpenIndex(openIndex === index ? null : index)
                }
                className="flex w-full items-center justify-between p-6 text-left"
              >
                <span className="text-lg font-semibold text-white">
                  {faq.question}
                </span>

                <ChevronDown
                  className={`transition ${
                    openIndex === index ? "rotate-180" : ""
                  }`}
                />
              </button>

              {openIndex === index && (
                <div className="px-6 pb-6 text-slate-400 leading-7">
                  {faq.answer}
                </div>
              )}
            </div>
          ))}

        </div>

      </div>
    </section>
  );
}