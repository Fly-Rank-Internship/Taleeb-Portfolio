import { EMAIL_CTA, MAILTO, SITE_NAME } from "@/lib/site";

export default function SiteFooter() {
  return (
    <footer className="border-t border-ink/10">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-4 px-5 py-8 sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <p className="text-sm text-slate">
          © 2026 {SITE_NAME} · Front end developer
        </p>
        <a
          href={MAILTO}
          className="inline-flex items-center gap-1.5 text-sm font-medium text-terracotta underline decoration-terracotta/40 underline-offset-4 hover:decoration-terracotta"
        >
          {EMAIL_CTA}
          <span aria-hidden="true">→</span>
        </a>
      </div>
    </footer>
  );
}
