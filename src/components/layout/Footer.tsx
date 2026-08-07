export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#08111f]">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-6 py-10 text-center text-slate-400 md:flex-row">
        <p>
          © {new Date().getFullYear()} ArchitectAI University. All rights
          reserved.
        </p>

        <p className="text-sm">
          Designed for the future of Architecture & AI.
        </p>
      </div>
    </footer>
  );
}