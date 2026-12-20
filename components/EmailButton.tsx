import { EMAIL_CTA, MAILTO } from "@/lib/site";

type EmailButtonProps = {
  label?: string;
  className?: string;
};

/** The one terracotta filled button. Used only for the email call to action. */
export default function EmailButton({
  label = EMAIL_CTA,
  className = "",
}: EmailButtonProps) {
  return (
    <a
      href={MAILTO}
      className={`inline-flex items-center justify-center gap-2 rounded-full bg-terracotta px-6 py-3 text-sm font-semibold text-paper transition-colors hover:bg-[#9d4524] ${className}`}
    >
      {label}
      <span aria-hidden="true">→</span>
    </a>
  );
}
