import { Suspense } from "react";
import LoginForm from "./LoginForm";

export default function LoginPage() {
  return (
    <main className="min-h-screen flex items-center justify-center bg-slate-950 px-4">
      <Suspense
        fallback={
          <div className="w-full max-w-md rounded-2xl bg-slate-900 p-8 shadow-xl border border-slate-800">
            <p className="text-center text-slate-400">
              Loading login...
            </p>
          </div>
        }
      >
        <LoginForm />
      </Suspense>
    </main>
  );
}

