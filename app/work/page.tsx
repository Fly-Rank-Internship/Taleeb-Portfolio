import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import EmailCta from "@/components/EmailCta";
import SupportingWork from "@/components/SupportingWork";

export const metadata: Metadata = {
  title: "Work · Muhammad Taleeb Raza",
  description:
    "Real shipped work by Muhammad Taleeb Raza, in order of strength: FYP Management Portal, FeeFlow and Beyond.",
};

export default function WorkPage() {
  return (
    <>
      <section className="border-b border-ink/10">
        <div className="mx-auto w-full max-w-6xl px-5 pb-14 pt-16 sm:px-8 sm:pb-16 sm:pt-24">
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-slate">
            Work
          </p>
          <h1 className="mt-5 max-w-3xl text-4xl font-semibold leading-[1.08] tracking-tight text-ink sm:text-5xl">
            Real shipped work, in order of strength.
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate sm:text-lg">
            One live web app leads the list. Two more projects are in progress
            and shown as short summaries.
          </p>
        </div>
      </section>

      {/* Lead case excerpt */}
      <section
        aria-labelledby="lead-case-heading"
        className="mx-auto w-full max-w-6xl px-5 py-16 sm:px-8 sm:py-20"
      >
        <article className="grid items-center gap-8 lg:grid-cols-[1.2fr_1fr] lg:gap-14">
          <Link
            href="/work/fyp-management-portal"
            className="block overflow-hidden rounded-2xl border border-ink/10 bg-white/50"
            aria-label="Read the FYP Management Portal case"
          >
            <Image
              src="/images/fyp-login-desktop.png"
              alt="Sign-in screen of the FYP Management Portal on desktop, with the University of Haripur logo and a sign-in card."
              width={1440}
              height={1000}
              sizes="(min-width: 1024px) 680px, 100vw"
              className="h-auto w-full"
            />
          </Link>

          <div>
            <p className="text-xs font-medium uppercase tracking-[0.16em] text-slate">
              Lead project · Live web app
            </p>
            <h2
              id="lead-case-heading"
              className="mt-3 text-3xl font-semibold tracking-tight text-ink sm:text-4xl"
            >
              FYP Management Portal
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate">
              A final year project management system for University of Haripur.
              Supervisors leave review remarks and ratings on student work, and
              students see the feedback in one place.
            </p>
            <p className="mt-4 text-base leading-relaxed text-slate">
              The portal is live at fypportaluoh.tech.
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
      </section>

      {/* Supporting work */}
      <section
        aria-labelledby="supporting-work-heading"
        className="border-t border-ink/10"
      >
        <div className="mx-auto w-full max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-slate">
            In progress
          </p>
          <h2
            id="supporting-work-heading"
            className="mt-3 max-w-2xl text-3xl font-semibold tracking-tight text-ink sm:text-4xl"
          >
            Two more projects, early and honest.
          </h2>
          <div className="mt-8">
            <SupportingWork />
          </div>
        </div>
      </section>

      <EmailCta />
    </>
  );
}
