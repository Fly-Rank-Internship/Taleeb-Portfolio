const supportingWork = [
  {
    name: "FeeFlow",
    meta: "Product spec · PRD v1.2",
    description:
      "A fee management app for a private tutor. PRD v1.2 and a settings slice are drafted.",
  },
  {
    name: "Beyond",
    meta: "Chrome extension · v0.1.1 in progress",
    description:
      "A Chrome extension with Find+ and Copy+ for faster searching and copying on the web.",
  },
];

/** Non-clickable summary cards. No dead links. */
export default function SupportingWork() {
  return (
    <ul className="grid gap-5 sm:grid-cols-2">
      {supportingWork.map((item) => (
        <li
          key={item.name}
          className="rounded-2xl border border-ink/10 bg-white/50 p-6 sm:p-7"
        >
          <p className="text-xs font-medium uppercase tracking-[0.16em] text-slate">
            {item.meta}
          </p>
          <h3 className="mt-3 text-xl font-semibold tracking-tight text-ink">
            {item.name}
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-slate">
            {item.description}
          </p>
        </li>
      ))}
    </ul>
  );
}
