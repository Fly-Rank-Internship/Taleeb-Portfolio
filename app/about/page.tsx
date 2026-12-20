import type { Metadata } from "next";
import EmailCta from "@/components/EmailCta";

export const metadata: Metadata = {
  title: "About · Muhammad Taleeb Raza",
  description:
    "Muhammad Taleeb Raza is a front end developer who builds real web apps. AI helps him draft and review; he decides, checks and tests.",
};

export default function AboutPage() {
  return (
    <>
      <section className="border-b border-ink/10">
        <div className="mx-auto w-full max-w-6xl px-5 pb-14 pt-16 sm:px-8 sm:pb-16 sm:pt-24">
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-slate">
            About
          </p>
          <h1 className="mt-5 max-w-3xl text-4xl font-semibold leading-[1.08] tracking-tight text-ink sm:text-5xl">
            I build real web apps and stay close to how people use them.
          </h1>
        </div>
      </section>

      <section
        aria-labelledby="who-heading"
        className="mx-auto w-full max-w-6xl px-5 py-16 sm:px-8 sm:py-20"
      >
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr] md:gap-16">
          <div>
            <h2
              id="who-heading"
              className="text-2xl font-semibold tracking-tight text-ink sm:text-3xl"
            >
              Who I am and how I work
            </h2>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-ink sm:text-lg">
              I am Muhammad Taleeb Raza, a front end developer. I build real web
              apps and care about how clearly they work for the people who use
              them.
            </p>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate sm:text-lg">
              I work with AI. It helps me draft and review code; I decide what
              ships, check it and test it.
            </p>
          </div>

          {/* Photo placeholder: real photo only, no generated portrait */}
          <figure>
            <div
              className="flex aspect-[4/5] w-full items-center justify-center rounded-2xl border border-dashed border-slate/40 bg-white/50 p-6 text-center"
              role="img"
              aria-label="Placeholder for a real photo of Muhammad Taleeb Raza. Real photo to be added."
            >
              <span className="text-sm font-medium text-slate">
                Real photo to be added.
              </span>
            </div>
            <figcaption className="mt-3 text-sm text-slate">
              Placeholder only. A real photo goes here later.
            </figcaption>
          </figure>
        </div>
      </section>

      <section
        aria-labelledby="decision-heading"
        className="border-t border-ink/10"
      >
        <div className="mx-auto w-full max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
          <div className="grid gap-10 md:grid-cols-[1.2fr_1fr] md:gap-16">
            <div>
              <p className="text-xs font-medium uppercase tracking-[0.2em] text-slate">
                One design decision
              </p>
              <h2
                id="decision-heading"
                className="mt-3 max-w-xl text-2xl font-semibold tracking-tight text-ink sm:text-3xl"
              >
                Keep the remark and the rating in one column.
              </h2>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-slate sm:text-lg">
                On the FYP supervisor screen, the remark and the rating sit in
                one column. The supervisor writes the remark, sets the rating and
                finishes the review without switching context.
              </p>
            </div>

            <figure className="rounded-2xl border border-ink/10 bg-white/50 p-6 sm:p-8">
              <div
                aria-hidden="true"
                className="mx-auto flex max-w-xs flex-col gap-3"
              >
                <div className="rounded-xl border border-ink/10 bg-paper px-4 py-3">
                  <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-slate">
                    Remark
                  </p>
                  <p className="mt-1.5 text-sm text-ink/60">
                    Write a review remark…
                  </p>
                </div>
                <div className="rounded-xl border border-ink/10 bg-paper px-4 py-3">
                  <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-slate">
                    Rating
                  </p>
                  <div className="mt-2.5 flex gap-1.5">
                    {[0, 1, 2, 3, 4].map((dot) => (
                      <span
                        key={dot}
                        className={`h-2.5 w-2.5 rounded-full ${
                          dot < 4 ? "bg-slate" : "bg-slate/25"
                        }`}
                      />
                    ))}
                  </div>
                </div>
              </div>
              <figcaption className="mt-5 text-center text-sm text-slate">
                FYP supervisor review screen. Remark and rating in one column.
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      <EmailCta />
    </>
  );
}
