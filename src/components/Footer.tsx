import Link from "next/link";
import {
  Brain,
  Mail,
  Phone,
  MapPin,
} from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-slate-800 bg-slate-950">
      <div className="mx-auto max-w-7xl px-6 py-16">

        <div className="grid gap-12 md:grid-cols-4">

          {/* Logo */}

          <div>
            <div className="flex items-center gap-3">
              <Brain className="h-8 w-8 text-cyan-400" />

              <h2 className="text-2xl font-bold text-white">
                ArchitectAI
              </h2>
            </div>

            <p className="mt-5 text-slate-400 leading-7">
              An AI-powered learning platform helping students master
              Artificial Intelligence through practical projects,
              real-world applications, and industry-focused courses.
            </p>
          </div>

          {/* Quick Links */}

          <div>
            <h3 className="text-lg font-semibold text-white">
              Quick Links
            </h3>

            <div className="mt-5 flex flex-col gap-3">

              <Link href="/" className="text-slate-400 hover:text-cyan-400">
                Home
              </Link>

              <Link href="/about" className="text-slate-400 hover:text-cyan-400">
                About
              </Link>

              <Link href="/programs" className="text-slate-400 hover:text-cyan-400">
                Programs
              </Link>

              <Link href="/projects" className="text-slate-400 hover:text-cyan-400">
                Projects
              </Link>

              <Link href="/contact" className="text-slate-400 hover:text-cyan-400">
                Contact
              </Link>

            </div>
          </div>

          {/* Contact */}

          <div>

            <h3 className="text-lg font-semibold text-white">
              Contact
            </h3>

            <div className="mt-5 space-y-4">

              <div className="flex items-center gap-3 text-slate-400">
                <Mail className="h-5 w-5 text-cyan-400" />
                support@architectai.com
              </div>

              <div className="flex items-center gap-3 text-slate-400">
                <Phone className="h-5 w-5 text-cyan-400" />
                +92 300 1234567
              </div>

              <div className="flex items-center gap-3 text-slate-400">
                <MapPin className="h-5 w-5 text-cyan-400" />
                Islamabad, Pakistan
              </div>

            </div>

          </div>

          {/* Newsletter */}

          <div>

            <h3 className="text-lg font-semibold text-white">
              Newsletter
            </h3>

            <p className="mt-5 text-slate-400">
              Subscribe to receive AI news and course updates.
            </p>

            <input
              type="email"
              placeholder="Email Address"
              className="mt-5 w-full rounded-xl border border-slate-700 bg-slate-900 p-3 text-white outline-none focus:border-cyan-400"
            />

            <button className="mt-4 w-full rounded-xl bg-cyan-500 py-3 font-semibold text-white transition hover:bg-cyan-400">
              Subscribe
            </button>

          </div>

        </div>

        <div className="mt-12 border-t border-slate-800 pt-8 text-center text-slate-500">
          © {new Date().getFullYear()} ArchitectAI. All rights reserved.
        </div>

      </div>
    </footer>
  );
}