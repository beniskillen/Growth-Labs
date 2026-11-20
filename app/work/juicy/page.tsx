import type { Metadata } from "next";
import { cookies } from "next/headers";
import { JUICY_COOKIE, juicyToken } from "./access";
import { JuicyGate } from "./Gate";
import { JuicyStudy } from "./Study";

export async function generateMetadata(): Promise<Metadata> {
  const jar = await cookies();
  const open = jar.get(JUICY_COOKIE)?.value === juicyToken();
  return {
    title: open ? "Juicy Fest — 100,000 tickets" : "Viral Event — case study",
    description: open
      ? "How a festival was built from a concept, then sold on culture before the spend."
      : "Available on request. Book a growth strategy session and list the Viral Event case study on the booking.",
    robots: { index: false, follow: false },
  };
}

export const dynamic = "force-dynamic";

export default async function JuicyCase({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  const [{ error }, jar] = await Promise.all([searchParams, cookies()]);
  const open = jar.get(JUICY_COOKIE)?.value === juicyToken();
  if (!open) return <JuicyGate error={error === "1"} />;
  return <JuicyStudy />;
}
