import EmailButton from "@/components/EmailButton";

type EmailCtaProps = {
  title?: string;
  body?: string;
};

export default function EmailCta({
  title = "Have a web app that needs to feel clear?",
  body = "Send a short note about the problem you want to solve. If it is a good fit, we can book a short call.",
}: EmailCtaProps) {
  return (
    <section aria-labelledby="email-cta-heading" className="border-t border-ink/10">
      <div className="mx-auto w-full max-w-6xl px-5 py-20 sm:px-8 sm:py-24">
        <p className="text-xs font-medium uppercase tracking-[0.2em] text-slate">
          Next step
        </p>
        <h2
          id="email-cta-heading"
          className="mt-3 max-w-xl text-3xl font-semibold tracking-tight text-ink sm:text-4xl"
        >
          {title}
        </h2>
        <p className="mt-4 max-w-lg text-base leading-relaxed text-slate">
          {body}
        </p>
        <div className="mt-8">
          <EmailButton />
        </div>
      </div>
    </section>
  );
}
