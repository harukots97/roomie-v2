import Link from "next/link";

export default function SignUpPage() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center px-6">
      <div className="w-full max-w-sm">
        <h1 className="text-2xl font-bold text-center">Create an account</h1>
        <p className="mt-2 text-center text-sm text-slate-500">
          Auth isn&apos;t wired up yet &mdash; this is a placeholder screen.
        </p>

        <form className="mt-8 flex flex-col gap-4">
          <input
            type="text"
            placeholder="Name"
            disabled
            className="rounded-md border border-slate-300 px-4 py-2 disabled:bg-slate-50"
          />
          <input
            type="email"
            placeholder="Email"
            disabled
            className="rounded-md border border-slate-300 px-4 py-2 disabled:bg-slate-50"
          />
          <input
            type="password"
            placeholder="Password"
            disabled
            className="rounded-md border border-slate-300 px-4 py-2 disabled:bg-slate-50"
          />
          <button
            type="button"
            disabled
            className="rounded-md bg-slate-900 px-4 py-2 text-white disabled:opacity-50"
          >
            Sign up
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-slate-500">
          Already have an account?{" "}
          <Link href="/sign-in" className="text-slate-900 underline">
            Sign in
          </Link>
        </p>
      </div>
    </main>
  );
}
