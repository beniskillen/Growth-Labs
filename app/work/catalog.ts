import { card as mtp } from "./mtp-health/copy";
import { study as bybit } from "./bybit/copy";
import { study as ethos } from "./ethos/copy";
import { study as fortem } from "./fortem/copy";
import { study as futurealty } from "./futurealty/copy";
import { study as introvert } from "./introvert/copy";
import { study as investors } from "./investors-agency/copy";
import { study as jobited } from "./jobited/copy";
import { study as juicy } from "./juicy/copy";
import { study as scala } from "./scala-lane/copy";
import { study as collective } from "./the-collective/copy";
import { study as corner } from "./your-corner-360/copy";
import { study as youfoodz } from "./youfoodz/copy";
import type { CaseStudy } from "./types";

export type StudyLink = {
  href: string;
  eyebrow: string;
  title: string;
  oneLiner: string;
  proof: string;
  vertical?: CaseStudy["vertical"];
};

function fromStudy(study: CaseStudy): StudyLink {
  return {
    href: `/work/${study.slug}`,
    eyebrow: study.card.eyebrow,
    title: study.card.title,
    oneLiner: study.card.oneLiner,
    proof: study.card.proof,
    vertical: study.vertical,
  };
}

export const studies: StudyLink[] = [
  {
    href: "/work/mtp-health",
    eyebrow: mtp.eyebrow,
    title: mtp.title,
    oneLiner: mtp.oneLiner,
    proof: mtp.proof,
    vertical: "local",
  },
  fromStudy(fortem),
  fromStudy(youfoodz),
  fromStudy(bybit),
  fromStudy(corner),
  fromStudy(ethos),
  fromStudy(juicy),
  fromStudy(scala),
  fromStudy(introvert),
  fromStudy(investors),
  fromStudy(futurealty),
  fromStudy(jobited),
  fromStudy(collective),
];

export const moreStudies = studies.filter((study) => study.href !== "/work/mtp-health");

/** Mock homepage verticals — key case studies only. */
export const verticalShowcase = {
  local: {
    title: "Local Business",
    copy: "Clinics, studios and service businesses that need one offer, local discovery and a CRM that books the next visit.",
    studies: [
      studies.find((s) => s.href === "/work/mtp-health")!,
      studies.find((s) => s.href === "/work/ethos")!,
      studies.find((s) => s.href === "/work/your-corner-360")!,
    ],
  },
  ecommerce: {
    title: "E-Commerce",
    copy: "Category sentence first. Then creative, retention and paid. YouFoodz is the aesthetic lead for this lane.",
    studies: [
      studies.find((s) => s.href === "/work/youfoodz")!,
      studies.find((s) => s.href === "/work/scala-lane")!,
    ],
  },
  launches: {
    title: "Launches",
    copy: "Culture moments, festivals and partner launches where demand has to spike on a date — then become a system.",
    studies: [
      studies.find((s) => s.href === "/work/juicy")!,
      studies.find((s) => s.href === "/work/fortem")!,
      studies.find((s) => s.href === "/work/bybit")!,
    ],
  },
} as const;
