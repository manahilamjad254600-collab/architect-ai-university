"use client";

import Link from "next/link";
import { useSession, signOut } from "next-auth/react";
import { GraduationCap, LogOut, LayoutDashboard, Sparkles } from "lucide-react";

export default function Navbar() {
  const { data: session } = useSession();

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-slate-950/80 backdrop-blur-xl">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6">

        {/* Logo */}
        <Link href="/" className="flex items-center gap-3 group">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 shadow-lg shadow-blue-500/20 transition group-hover:scale-105">
            <GraduationCap className="h-6 w-6 text-white" />
          </div>

          <div>
            <h1 className="text-xl font-bold text-white">
              ArchitectAI
            </h1>
            <p className="text-xs text-slate-400">
              University
            </p>
          </div>
        </Link>

        {/* Navigation */}
        <nav className="hidden lg:flex items-center gap-8 rounded-full border border-white/10 bg-slate-900/60 px-8 py-3">

          <Link
            href="/"
            className="text-slate-300 transition hover:text-cyan-400"
          >
            Home
          </Link>

          <Link
            href="/programs"
            className="text-slate-300 transition hover:text-cyan-400"
          >
            Programs
          </Link>

          <Link
            href="/projects"
            className="text-slate-300 transition hover:text-cyan-400"
          >
            Projects
          </Link>

          <Link
            href="/dashboard"
            className="flex items-center gap-2 text-slate-300 transition hover:text-cyan-400"
          >
            <LayoutDashboard size={18} />
            Dashboard
          </Link>

          <Link
            href="/dashboard/assistant"
            className="flex items-center gap-2 text-slate-300 transition hover:text-cyan-400"
          >
            <Sparkles size={18} />
            AI Assistant
          </Link>

        </nav>

        {/* Right Side */}
        <div className="flex items-center gap-4">

          {session ? (
            <>
              <div className="hidden md:block text-right">
                <p className="text-sm font-medium text-white">
                  {session.user?.name || "Student"}
                </p>

                <p className="text-xs text-slate-400">
                  {session.user?.email}
                </p>
              </div>

              <button
                onClick={() => signOut({ callbackUrl: "/" })}
                className="flex items-center gap-2 rounded-xl bg-red-600 px-5 py-2.5 text-white transition hover:bg-red-700"
              >
                <LogOut size={18} />
                Logout
              </button>
            </>
          ) : (
            <>
              <Link
                href="/login"
                className="rounded-xl border border-slate-700 px-5 py-2.5 text-slate-300 transition hover:border-cyan-500 hover:text-white"
              >
                Login
              </Link>

              <Link
                href="/signup"
                className="rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 px-5 py-2.5 font-semibold text-white shadow-lg shadow-cyan-500/20 transition hover:scale-105"
              >
                Get Started
              </Link>
            </>
          )}

        </div>

      </div>
    </header>
  );
}