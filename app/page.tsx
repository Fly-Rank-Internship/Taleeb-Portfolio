import Image from "next/image";
import Link from "next/link";
import EmailButton from "@/components/EmailButton";
import EmailCta from "@/components/EmailCta";
import SupportingWork from "@/components/SupportingWork";
import { CLAIM, PROOF } from "@/lib/site";

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-ink/10">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 hidden w-3/5 opacity-55 md:block"
        >
          <Image
            src="/images/hero-texture-option-b.jpg"
            alt=""
            fill
            priority
            sizes="60vw"
            className="object-cover object-right"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-paper via-paper/70 to-transparent" />
        </div>

        <div className="relative mx-auto w-full max-w-6xl px-5 pb-20 pt-16 sm:px-8 sm:pb-28 sm:pt-24">
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-slate">
            Front end developer
          </p>
          <h1 className="mt-5 max-w-3xl text-4xl font-semibold leading-[1.05] tracking-tight text-ink sm:text-6xl">
            {CLAIM}
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-slate sm:text-lg">
            {PROOF}
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-x-7 gap-y-4">
            <EmailButton />
            <Link
              href="/work"
              className="group inline-flex items-center gap-2 text-sm font-semibold text-ink underline decoration-ink/30 underline-offset-4 hover:decoration-ink"
            >
              See the work
              <span
                aria-hidden="true"
                className="transition-transform group-hover:translate-x-0.5"
              >
                →
              </span>
            </Link>
          </div>
        </div>
      </section>

      {/* Selected work */}
      <section
        aria-labelledby="selected-work-heading"
        className="mx-auto w-full max-w-6xl px-5 py-20 sm:px-8 sm:py-24"
      >
        <p className="text-xs font-medium uppercase tracking-[0.2em] text-slate">
          Selected work
        </p>
        <h2
          id="selected-work-heading"
          className="mt-3 max-w-2xl text-3xl font-semibold tracking-tight text-ink sm:text-4xl"
        >
          Real screens from real work.
        </h2>

        {/* Lead card: FYP Management Portal */}
        <article className="mt-10 grid items-center gap-8 rounded-3xl border border-ink/10 bg-white/50 p-5 sm:p-8 lg:grid-cols-[1.15fr_1fr] lg:gap-12">
          <Link
            href="/work/fyp-management-portal"
            className="block overflow-hidden rounded-2xl border border-ink/10 bg-paper"
            aria-label="Read the FYP Management Portal case"
          >
            <Image
              src="/images/fyp-login-desktop.png"
              alt="Sign-in screen of the FYP Management Portal on desktop, with the University of Haripur logo and a sign-in card."
              width={1440}
              height={1000}
              sizes="(min-width: 1024px) 620px, 100vw"
              className="h-auto w-full"
            />
          </Link>

          <div>
            <p className="text-xs font-medium uppercase tracking-[0.16em] text-slate">
              Lead project · Live web app
            </p>
            <h3 className="mt-3 text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
              FYP Management Portal
            </h3>
            <p className="mt-4 text-base leading-relaxed text-slate">
              A final year project management system for University of Haripur.
              Supervisors leave review remarks and ratings on student work, and
              students see the feedback in one place.
            </p>
            <Link
              href="/work/fyp-management-portal"
              className="mt-7 inline-flex items-center gap-2 rounded-full border border-ink/20 px-5 py-2.5 text-sm font-semibold text-ink transition-colors hover:border-ink"
            >
              Read the FYP case
              <span aria-hidden="true">→</span>
            </Link>
          </div>
        </article>

        {/* Supporting cards */}
        <div className="mt-5">
          <SupportingWork />
        </div>
      </section>

      {/* About strip */}
      <section
        aria-labelledby="about-strip-heading"
        className="border-t border-ink/10"
      >
        <div className="mx-auto grid w-full max-w-6xl gap-8 px-5 py-16 sm:px-8 sm:py-20 md:grid-cols-[1fr_1.4fr] md:gap-16">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-slate">
              About
            </p>
            <h2
              id="about-strip-heading"
              className="mt-3 text-3xl font-semibold tracking-tight text-ink sm:text-4xl"
            >
              Clear work, checked by hand.
            </h2>
          </div>
          <div>
            <p className="text-base leading-relaxed text-ink sm:text-lg">
              I am Muhammad Taleeb Raza, a front end developer. I build full web
              apps, not just screens.
            </p>
            <p className="mt-4 text-base leading-relaxed text-slate sm:text-lg">
              I work with AI. It helps me draft and review code; I decide what
              ships, check it and test it.
            </p>
            <Link
              href="/about"
              className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-ink underline decoration-ink/30 underline-offset-4 hover:decoration-ink"
            >
              More about how I work
              <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </section>

      <EmailCta />
    </>
  );
}
