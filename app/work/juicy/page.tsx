import type { Metadata } from "next";
import "./juicy.css";
import { JuicyStudy } from "./Study";

export const metadata: Metadata = {
  title: "Juicy Fest — $30M+ ticket sales",
  description:
    "Team case study with The RAW. $7M in 4 hours, 44k tickets in the spike, 1,000+ influencers, $30M+ in total ticket sales. Culture first. Paid only on what was already moving.",
  robots: { index: false, follow: false },
};

export default function JuicyCase() {
  return <JuicyStudy />;
}
