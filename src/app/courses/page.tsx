export default function CoursesPage() {
  return (
    <main className="min-h-screen bg-slate-950 text-white p-10">
      <div className="max-w-6xl mx-auto">

        <h1 className="text-5xl font-bold text-cyan-400">
          AI Learning Hub
        </h1>

        <p className="text-slate-400 mt-4">
          Learn architecture, engineering, and AI through interactive courses.
        </p>

        <div className="grid md:grid-cols-3 gap-6 mt-10">

          <div className="bg-slate-900 border border-slate-800 rounded-xl p-6">
            <h2 className="text-xl font-semibold">Architecture Basics</h2>
            <p className="text-slate-400 mt-3">
              Learn architectural principles and modern building design.
            </p>
          </div>

          <div className="bg-slate-900 border border-slate-800 rounded-xl p-6">
            <h2 className="text-xl font-semibold">Structural Engineering</h2>
            <p className="text-slate-400 mt-3">
              Understand beams, columns, foundations and structural analysis.
            </p>
          </div>

          <div className="bg-slate-900 border border-slate-800 rounded-xl p-6">
            <h2 className="text-xl font-semibold">AI for Construction</h2>
            <p className="text-slate-400 mt-3">
              Discover how artificial intelligence improves planning and construction.
            </p>
          </div>

        </div>

      </div>
    </main>
  );
}