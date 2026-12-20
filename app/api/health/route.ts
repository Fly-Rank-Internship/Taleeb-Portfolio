import { NextResponse } from "next/server";
import { APP_NAME, APP_VERSION } from "@/lib/site";

export const dynamic = "force-dynamic";

export function GET() {
  const environment =
    process.env.VERCEL_ENV ?? process.env.NODE_ENV ?? "development";

  return NextResponse.json(
    {
      status: "ok",
      app: APP_NAME,
      version: APP_VERSION,
      timestamp: new Date().toISOString(),
      environment,
    },
    {
      headers: {
        "Cache-Control": "no-store, max-age=0",
      },
    },
  );
}
