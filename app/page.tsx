import Link from "next/link";

const STRIPE_PAYMENT_LINK =
  process.env.NEXT_PUBLIC_STRIPE_PAYMENT_LINK ?? "#";

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col">
      <header className="flex items-center justify-between px-6 py-4 max-w-6xl mx-auto w-full">
        <span className="text-xl font-semibold">Roomie</span>
        <nav className="flex items-center gap-4 text-sm">
          <Link href="/sign-in" className="text-slate-600 hover:text-slate-900">
            Sign in
          </Link>
          <Link
            href="/sign-up"
            className="rounded-md bg-slate-900 px-4 py-2 text-white hover:bg-slate-700"
          >
            Sign up
          </Link>
        </nav>
      </header>

      <section className="flex-1 flex flex-col items-center justify-center text-center px-6 py-24">
        <h1 className="text-4xl sm:text-5xl font-bold tracking-tight max-w-2xl">
          Find your perfect roommate, hassle-free.
        </h1>
        <p className="mt-4 max-w-xl text-slate-600">
          Roomie matches you with compatible roommates so you can stop
          scrolling through listings and start living.
        </p>
        <div className="mt-8 flex gap-4">
          <Link
            href="/sign-up"
            className="rounded-md bg-slate-900 px-6 py-3 text-white hover:bg-slate-700"
          >
            Get started
          </Link>
          <a
            href="#pricing"
            className="rounded-md border border-slate-300 px-6 py-3 hover:bg-slate-50"
          >
            See pricing
          </a>
        </div>
      </section>

      <section id="pricing" className="px-6 py-24 bg-slate-50">
        <div className="max-w-md mx-auto text-center">
          <h2 className="text-3xl font-bold">Pricing</h2>
          <p className="mt-2 text-slate-600">
            Simple, one-time pricing to get matched.
          </p>
          <div className="mt-8 rounded-xl border border-slate-200 bg-white p-8 shadow-sm">
            <p className="text-4xl font-bold">$9</p>
            <p className="text-slate-500 mt-1">one-time</p>
            <a
              href={STRIPE_PAYMENT_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-block w-full rounded-md bg-slate-900 px-6 py-3 text-white hover:bg-slate-700"
            >
              Get matched
            </a>
            {STRIPE_PAYMENT_LINK === "#" && (
              <p className="mt-3 text-xs text-amber-600">
                Set NEXT_PUBLIC_STRIPE_PAYMENT_LINK to your Stripe Payment
                Link URL.
              </p>
            )}
          </div>
        </div>
      </section>

      <footer className="px-6 py-8 text-center text-sm text-slate-500">
        &copy; {new Date().getFullYear()} Roomie. All rights reserved.
      </footer>
    </main>
  );
}
