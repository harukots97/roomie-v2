import Link from "next/link";

const STRIPE_PAYMENT_LINK =
  process.env.NEXT_PUBLIC_STRIPE_PAYMENT_LINK ?? "#";

export default function Home() {
  return (
    <main>
      <header className="max-w-6xl mx-auto flex items-center justify-between px-6 py-5">
        <span className="text-body font-normal">roomie</span>
        <nav className="hidden md:flex items-center gap-8 text-btn font-medium">
          <a href="#features" className="text-ink/80 hover:text-ink">
            Product
          </a>
          <a href="#how" className="text-ink/80 hover:text-ink">
            How it works
          </a>
          <a href="#pricing" className="text-ink/80 hover:text-ink">
            Pricing
          </a>
        </nav>
        <div className="flex items-center gap-3">
          <Link
            href="/sign-in"
            className="bg-surface-white text-ink text-btn font-medium rounded-lg px-4 py-3 shadow-hairline"
          >
            Sign in
          </Link>
          <Link
            href="/sign-up"
            className="bg-ink text-on-dark text-btn font-medium rounded-lg px-4 py-3 hover:bg-ink-900"
          >
            Get matched
          </Link>
        </div>
      </header>

      {/* Hero */}
      <section className="max-w-3xl mx-auto text-center px-6 pt-16 pb-24">
        <h1 className="text-display-sm md:text-display font-normal">
          Find a roommate you actually like living with.
        </h1>
        <p className="mt-6 text-body max-w-xl mx-auto text-ink/70">
          Roomie matches you on habits, schedule, and budget &mdash; so you
          skip the awkward group chats and move in with someone who fits.
        </p>
        <div className="mt-8 flex items-center justify-center gap-3">
          <Link
            href="/sign-up"
            className="bg-ink text-on-dark text-btn font-medium rounded-lg px-6 py-4 hover:bg-ink-900"
          >
            Get started
          </Link>
          <a
            href="#how"
            className="bg-surface-white text-ink text-btn font-medium rounded-lg px-6 py-4 shadow-hairline"
          >
            See how it works
          </a>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="max-w-6xl mx-auto px-6 py-16">
        <h2 className="text-title-md font-normal text-center">
          Built to make matching feel obvious
        </h2>
        <div className="mt-12 grid md:grid-cols-3 gap-5">
          <div className="bg-surface-white rounded-xl shadow-hairline p-6">
            <div className="w-9 h-9 rounded-md bg-accent-blue-light flex items-center justify-center">
              <span className="w-2 h-2 rounded-full bg-accent-blue-deep" />
            </div>
            <h3 className="mt-5 text-title-sm font-normal">
              Compatibility matching
            </h3>
            <p className="mt-2 text-ink/70 text-[16px] leading-normal">
              We score compatibility on sleep schedule, cleanliness, and
              noise tolerance &mdash; not just budget and location.
            </p>
          </div>
          <div className="bg-surface-white rounded-xl shadow-hairline p-6">
            <div className="w-9 h-9 rounded-md bg-accent-pink flex items-center justify-center">
              <span className="w-2 h-2 rounded-full bg-accent-orange" />
            </div>
            <h3 className="mt-5 text-title-sm font-normal">
              Verified profiles
            </h3>
            <p className="mt-2 text-ink/70 text-[16px] leading-normal">
              Every profile is ID-verified before it&apos;s shown to you, so
              you&apos;re never guessing who you&apos;re talking to.
            </p>
          </div>
          <div className="bg-surface-white rounded-xl shadow-hairline p-6">
            <div className="w-9 h-9 rounded-md bg-accent-yellow flex items-center justify-center">
              <span className="w-2 h-2 rounded-full bg-ink" />
            </div>
            <h3 className="mt-5 text-title-sm font-normal">
              Direct messaging
            </h3>
            <p className="mt-2 text-ink/70 text-[16px] leading-normal">
              Message matches directly in Roomie &mdash; no giving out your
              number until you&apos;re ready.
            </p>
          </div>
        </div>
      </section>

      {/* How it works - dark band */}
      <section id="how" className="bg-surface-dark text-on-dark mt-8">
        <div className="max-w-6xl mx-auto px-6 py-20">
          <h2 className="text-title-md font-normal text-center">
            How it works
          </h2>
          <div className="mt-12 grid md:grid-cols-3 gap-8">
            <div>
              <div className="w-8 h-8 rounded-full flex items-center justify-center text-btn font-medium bg-accent-cyan text-ink">
                1
              </div>
              <h3 className="mt-4 text-title-sm font-normal">
                Build your profile
              </h3>
              <p className="mt-2 text-on-dark/70 text-[16px] leading-normal">
                Tell us your budget, move-in date, and how you actually live.
              </p>
            </div>
            <div>
              <div className="w-8 h-8 rounded-full flex items-center justify-center text-btn font-medium bg-accent-blue text-ink">
                2
              </div>
              <h3 className="mt-4 text-title-sm font-normal">Get matched</h3>
              <p className="mt-2 text-on-dark/70 text-[16px] leading-normal">
                We surface a short list of people who actually fit &mdash;
                not a giant feed to scroll.
              </p>
            </div>
            <div>
              <div className="w-8 h-8 rounded-full flex items-center justify-center text-btn font-medium bg-accent-yellow text-ink">
                3
              </div>
              <h3 className="mt-4 text-title-sm font-normal">
                Message &amp; move in
              </h3>
              <p className="mt-2 text-on-dark/70 text-[16px] leading-normal">
                Chat in-app, meet up, and lock in your new place with
                someone you trust.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="px-6 py-24">
        <div className="max-w-md mx-auto text-center">
          <h2 className="text-title-md font-normal">Pricing</h2>
          <p className="mt-2 text-ink/70">
            Simple, one-time pricing to get matched.
          </p>
          <div className="mt-8 rounded-xl bg-surface-white shadow-hairline p-8">
            <p className="text-display-sm font-normal">$9</p>
            <p className="text-ink/50 mt-1">one-time</p>
            <a
              href={STRIPE_PAYMENT_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-block w-full bg-ink text-on-dark text-btn font-medium rounded-lg px-6 py-4 hover:bg-ink-900"
            >
              Get matched
            </a>
            {STRIPE_PAYMENT_LINK === "#" && (
              <p className="mt-3 text-xs text-accent-orange">
                Set NEXT_PUBLIC_STRIPE_PAYMENT_LINK to your Stripe Payment
                Link URL.
              </p>
            )}
          </div>
        </div>
      </section>

      <footer className="max-w-6xl mx-auto px-6 py-10 flex items-center justify-between text-[14px] text-ink/50 border-t border-hairline">
        <span>&copy; {new Date().getFullYear()} Roomie</span>
        <div className="flex gap-6">
          <a href="#" className="hover:text-ink">
            Privacy
          </a>
          <a href="#" className="hover:text-ink">
            Terms
          </a>
        </div>
      </footer>
    </main>
  );
}
