import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import EmailCta from "@/components/EmailCta";

export const metadata: Metadata = {
  title: "FYP Management Portal · Muhammad Taleeb Raza",
  description:
    "Case study: FYP Management Portal, a final year project management system where supervisors leave review remarks and ratings on student work.",
};

const nextSteps = [
  "Simplify the supervisor review screen so a remark and a rating take fewer clicks.",
  "Add clear empty and error states to every list and form.",
  "Run a short usability test with a few supervisors and students, then fix what confuses them.",
];

export default function FypCasePage() {
  return (
    <>
      <article>
        {/* Title */}
        <header className="border-b border-ink/10">
          <div className="mx-auto w-full max-w-6xl px-5 pb-14 pt-12 sm:px-8 sm:pb-16 sm:pt-16">
            <Link
              href="/work"
              className="inline-flex items-center gap-2 text-sm font-medium text-slate underline-offset-4 hover:text-ink hover:underline"
            >
              <span aria-hidden="true">←</span> All work
            </Link>
            <p className="mt-8 text-xs font-medium uppercase tracking-[0.2em] text-slate">
              Case study · Live web app
            </p>
            <h1 className="mt-4 max-w-3xl text-4xl font-semibold leading-[1.05] tracking-tight text-ink sm:text-6xl">
              FYP Management Portal
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-slate sm:text-xl">
              Final year project reviews are hard to follow when remarks and
              ratings live in meetings, paper and chat instead of one place.
            </p>
            <dl className="mt-10 grid max-w-xl grid-cols-1 gap-6 border-t border-ink/10 pt-6 sm:grid-cols-2">
              <div>
                <dt className="text-xs font-medium uppercase tracking-[0.16em] text-slate">
                  Role
                </dt>
                <dd className="mt-1 text-sm font-medium text-ink">
                  Front end developer
                </dd>
              </div>
              <div>
                <dt className="text-xs font-medium uppercase tracking-[0.16em] text-slate">
                  Status
                </dt>
                <dd className="mt-1 text-sm font-medium text-ink">
                  Live at{" "}
                  <a
                    href="https://fypportaluoh.tech"
                    className="underline decoration-ink/30 underline-offset-4 hover:decoration-ink"
                    rel="noopener noreferrer"
                    target="_blank"
                  >
                    fypportaluoh.tech
                  </a>
                </dd>
              </div>
            </dl>
          </div>
        </header>

        {/* The problem */}
        <section
          aria-labelledby="problem-heading"
          className="mx-auto w-full max-w-6xl px-5 py-14 sm:px-8 sm:py-16"
        >
          <div className="grid gap-6 md:grid-cols-[1fr_1.6fr] md:gap-16">
            <h2
              id="problem-heading"
              className="text-2xl font-semibold tracking-tight text-ink sm:text-3xl"
            >
              The problem
            </h2>
            <div className="max-w-2xl space-y-4 text-base leading-relaxed text-slate sm:text-lg">
              <p>
                Supervisors meet students through the final year project course.
                They need to leave a review remark and a rating on student work,
                and students need to see that feedback.
              </p>
              <p>
                When that feedback sits in meetings, paper and chat, it gets
                lost. Students repeat the same mistakes, and supervisors repeat
                the same notes.
              </p>
            </div>
          </div>
        </section>

        {/* What I did and decided */}
        <section
          aria-labelledby="decisions-heading"
          className="border-t border-ink/10"
        >
          <div className="mx-auto w-full max-w-6xl px-5 py-14 sm:px-8 sm:py-16">
            <div className="grid gap-6 md:grid-cols-[1fr_1.6fr] md:gap-16">
              <h2
                id="decisions-heading"
                className="text-2xl font-semibold tracking-tight text-ink sm:text-3xl"
              >
                What I did and decided
              </h2>
              <div className="max-w-2xl space-y-5 text-base leading-relaxed text-slate sm:text-lg">
                <p>
                  I built a portal where supervisors leave review remarks and
                  ratings on student work, and students sign in to see them.
                </p>
                <p>
                  <span className="font-semibold text-ink">Decision:</span> on
                  the supervisor review screen, the remark and the rating stay in
                  one column. The supervisor finishes a review without switching
                  context.
                </p>
                <p>
                  <span className="font-semibold text-ink">Next step:</span>{" "}
                  refine that review flow and test it with supervisors and
                  students.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* The screens */}
        <section
          aria-labelledby="screens-heading"
          className="border-t border-ink/10"
        >
          <div className="mx-auto w-full max-w-6xl px-5 py-14 sm:px-8 sm:py-16">
            <h2
              id="screens-heading"
              className="text-2xl font-semibold tracking-tight text-ink sm:text-3xl"
            >
              The screens
            </h2>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate sm:text-lg">
              Real captures of the live portal sign-in screen, on desktop and on
              mobile.
            </p>

            <div className="mt-10 grid items-start gap-10 lg:grid-cols-[1.7fr_1fr] lg:gap-12">
              <figure>
                <div className="overflow-hidden rounded-2xl border border-ink/10 bg-white/50">
                  <Image
                    src="/images/fyp-login-desktop.png"
                    alt="FYP Portal sign-in screen on desktop: the University of Haripur logo, the title Final Year Project Management, and a sign-in card with roll number and password fields."
                    width={1440}
                    height={1000}
                    sizes="(min-width: 1024px) 760px, 100vw"
                    className="h-auto w-full"
                  />
                </div>
                <figcaption className="mt-3 text-sm text-slate">
                  Sign-in screen, desktop, 1440px. Real capture of the live
                  portal.
                </figcaption>
              </figure>

              <figure className="mx-auto w-full max-w-sm lg:mx-0">
                <div className="overflow-hidden rounded-2xl border border-ink/10 bg-white/50">
                  <Image
                    src="/images/fyp-login-mobile.png"
                    alt="FYP Portal sign-in screen on mobile: the University of Haripur logo above a sign-in card with roll number and password fields."
                    width={390}
                    height={844}
                    sizes="(min-width: 1024px) 380px, (min-width: 640px) 384px, 100vw"
                    className="h-auto w-full"
                  />
                </div>
                <figcaption className="mt-3 text-sm text-slate">
                  Sign-in screen, mobile, 390px. Real capture of the live portal.
                </figcaption>
              </figure>
            </div>
          </div>
        </section>

        {/* What came of it */}
        <section
          aria-labelledby="outcome-heading"
          className="border-t border-ink/10"
        >
          <div className="mx-auto w-full max-w-6xl px-5 py-14 sm:px-8 sm:py-16">
            <div className="grid gap-6 md:grid-cols-[1fr_1.6fr] md:gap-16">
              <h2
                id="outcome-heading"
                className="text-2xl font-semibold tracking-tight text-ink sm:text-3xl"
              >
                What came of it
              </h2>
              <div className="max-w-2xl space-y-4 text-base leading-relaxed text-slate sm:text-lg">
                <p>
                  The portal is now live at{" "}
                  <a
                    href="https://fypportaluoh.tech"
                    className="font-medium text-ink underline decoration-ink/30 underline-offset-4 hover:decoration-ink"
                    rel="noopener noreferrer"
                    target="_blank"
                  >
                    fypportaluoh.tech
                  </a>
                  . Supervisors and students can sign in there today.
                </p>
                <p>
                  I am not quoting usage numbers here. The honest result is a
                  working portal that is online and open to its users.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* What I would do next */}
        <section
          aria-labelledby="next-heading"
          className="border-t border-ink/10"
        >
          <div className="mx-auto w-full max-w-6xl px-5 py-14 sm:px-8 sm:py-16">
            <div className="grid gap-6 md:grid-cols-[1fr_1.6fr] md:gap-16">
              <h2
                id="next-heading"
                className="text-2xl font-semibold tracking-tight text-ink sm:text-3xl"
              >
                What I would do next
              </h2>
              <ul className="max-w-2xl space-y-3 text-base leading-relaxed text-slate sm:text-lg">
                {nextSteps.map((step) => (
                  <li key={step} className="flex gap-3">
                    <span aria-hidden="true" className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-slate" />
                    <span>{step}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      </article>

      <EmailCta
        title="Need a web app that is this clear?"
        body="Send a short note about your project. If it is a good fit, we can book a short call."
      />
    </>
  );
}
