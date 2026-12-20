import type { Metadata } from "next";
import Link from "next/link";
import { headers } from "next/headers";

export const metadata: Metadata = {
  title: "Health check · Muhammad Taleeb Raza",
  description: "Health check for this site. Fetches /api/health on the server.",
  robots: { index: false, follow: false },
};

type HealthData = {
  status: string;
  app: string;
  version: string;
  timestamp: string;
  environment: string;
};

function firstValue(value: string | null): string | null {
  const first = value?.split(",")[0]?.trim();
  return first ? first : null;
}

function isPrivateHostname(hostname: string): boolean {
  const host = hostname.toLowerCase().replace(/^\[|\]$/g, "");
  return (
    host === "localhost" ||
    host === "0.0.0.0" ||
    host === "::1" ||
    host.startsWith("127.") ||
    host.startsWith("10.") ||
    host.startsWith("192.168.") ||
    /^172\.(1[6-9]|2\d|3[01])\./.test(host)
  );
}

/**
 * Base URLs to try, in order:
 * 1. NEXT_PUBLIC_SITE_URL, when set.
 * 2. The Vercel deployment URL, when present.
 * 3. Public hosts from the request headers.
 * 4. The local server on 127.0.0.1 (port taken from the host header), which
 *    covers localhost and proxy setups that forward to an internal address.
 */
async function getCandidateUrls(): Promise<string[]> {
  const urls: string[] = [];

  const configured = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (configured) {
    urls.push(configured.replace(/\/+$/, ""));
  }

  const vercelUrl = process.env.VERCEL_URL?.trim();
  if (vercelUrl) {
    urls.push(`https://${vercelUrl.replace(/\/+$/, "")}`);
  }

  const requestHeaders = await headers();
  const forwardedProto = firstValue(requestHeaders.get("x-forwarded-proto"));
  const ports = new Set<string>(["3000"]);
  const hosts = [
    firstValue(requestHeaders.get("x-forwarded-host")),
    firstValue(requestHeaders.get("host")),
  ].filter((value): value is string => Boolean(value));

  for (const host of hosts) {
    const portMatch = host.match(/:(\d+)$/);
    if (portMatch) ports.add(portMatch[1]);

    const hostname = host.replace(/:\d+$/, "");
    if (!isPrivateHostname(hostname)) {
      urls.push(`${forwardedProto ?? "https"}://${host}`);
      urls.push(`https://${host}`);
      urls.push(`http://${host}`);
    }
  }

  for (const port of ports) {
    urls.push(`http://127.0.0.1:${port}`);
  }

  return Array.from(new Set(urls));
}

export default async function HealthPage() {
  let data: HealthData | null = null;
  let errorMessage: string | null = null;
  let source = "";

  const candidates = await getCandidateUrls();
  let lastError = "No base URL was available to call the health route.";

  for (const baseUrl of candidates) {
    const url = `${baseUrl}/api/health`;
    try {
      const response = await fetch(url, { cache: "no-store" });
      if (!response.ok) {
        lastError = `Health route returned HTTP ${response.status}.`;
        continue;
      }
      data = (await response.json()) as HealthData;
      source = url;
      break;
    } catch (error) {
      lastError =
        error instanceof Error ? error.message : "Unknown error while fetching.";
    }
  }

  if (!data) {
    errorMessage = lastError;
  }

  const rows: { label: string; value: string }[] = data
    ? [
        { label: "Status", value: data.status },
        { label: "App", value: data.app },
        { label: "Version", value: data.version },
        { label: "Timestamp", value: data.timestamp },
        { label: "Environment", value: data.environment },
      ]
    : [];

  return (
    <section className="mx-auto w-full max-w-3xl px-5 py-16 sm:px-8 sm:py-24">
      <Link
        href="/"
        className="inline-flex items-center gap-2 text-sm font-medium text-slate underline-offset-4 hover:text-ink hover:underline"
      >
        <span aria-hidden="true">←</span> Back to home
      </Link>

      <p className="mt-8 text-xs font-medium uppercase tracking-[0.2em] text-slate">
        System check
      </p>
      <h1 className="mt-4 text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
        Health check
      </h1>
      <p className="mt-4 max-w-xl text-base leading-relaxed text-slate">
        This page fetches the health route on the server and shows the data it
        gets back.
      </p>

      {data ? (
        <div className="mt-10 rounded-2xl border border-ink/10 bg-white/50 p-6 sm:p-8">
          <div className="flex items-center gap-3">
            <span
              aria-hidden="true"
              className="inline-block h-2.5 w-2.5 rounded-full bg-slate"
            />
            <p className="text-sm font-semibold text-ink">
              Health route responded
            </p>
          </div>
          <dl className="mt-6 divide-y divide-ink/10 border-t border-ink/10">
            {rows.map((row) => (
              <div
                key={row.label}
                className="grid gap-1 py-4 sm:grid-cols-[160px_1fr] sm:gap-4"
              >
                <dt className="text-xs font-medium uppercase tracking-[0.16em] text-slate sm:pt-0.5">
                  {row.label}
                </dt>
                <dd className="break-words font-mono text-sm text-ink">
                  {row.value}
                </dd>
              </div>
            ))}
          </dl>
          <p className="mt-6 break-all text-xs text-slate">
            Fetched from {source}
          </p>
        </div>
      ) : (
        <div
          role="alert"
          className="mt-10 rounded-2xl border border-ink/20 bg-white/50 p-6 sm:p-8"
        >
          <p className="text-sm font-semibold text-ink">
            The health route could not be reached.
          </p>
          <p className="mt-2 break-words text-sm text-slate">
            {errorMessage ?? "Unknown error."}
          </p>
          <a
            href="/health"
            className="mt-6 inline-flex items-center gap-2 rounded-full border border-ink/20 px-5 py-2.5 text-sm font-semibold text-ink transition-colors hover:border-ink"
          >
            Check again
          </a>
        </div>
      )}
    </section>
  );
}
