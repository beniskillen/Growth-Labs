import type { Metadata } from "next";
import {
  Arrow,
  CategoryKingsLink,
  Eyebrow,
  SectionHeading,
  SiteFrame,
  StrategyCta,
  TrustBar,
} from "../components";
import { SiteLink } from "../SiteLink";
import { verticalShowcase } from "../work/catalog";

export const metadata: Metadata = {
  title: "Mock home — Local · E-Commerce · Launches",
  description:
    "Proposed Growth Labs homepage mock: three core service areas with key case studies. Live home stays at / until Ben chooses.",
  robots: { index: false, follow: false },
};

const ghlModules = [
  {
    code: "A",
    title: "Strategy & plan",
    copy: "Offer, ICP, capacity and the scoreboard before anything is built.",
  },
  {
    code: "B",
    title: "Local discovery",
    copy: "GBP, foundation pages and local search so nearby demand can find you.",
  },
  {
    code: "C",
    title: "CRM & enquiry journey",
    copy: "Enquiry → booked → paid → retained. Required before paid media.",
  },
  {
    code: "D",
    title: "Creative testing",
    copy: "Angle volume so paid channels have enough variants to find winners.",
  },
  {
    code: "E",
    title: "Meta & Google ads",
    copy: "Paid after tracking is live. Media spend stays with the client.",
  },
  {
    code: "F/G",
    title: "BD AI · Phone AI",
    copy: "Chat and missed-call catch wired into the same CRM stages.",
  },
  {
    code: "R/H",
    title: "Reviews · Managed care",
    copy: "Review velocity and monthly hygiene once the build is live.",
  },
  {
    code: "CK",
    title: "Category Kings",
    copy: "Community continuity after the first install. Join or book a strategy.",
  },
];

export default function MockHomePage() {
  return (
    <SiteFrame className="mock-page">
      <section className="offer-hero grid-bg mock-hero">
        <div className="offer-hero-copy">
          <Eyebrow>MOCK HOME · NOT LIVE</Eyebrow>
          <h1>
            Three ways to become the <em>Category King</em> in your market.
          </h1>
          <p>
            Local Business. E-Commerce. Launches. Same first-principles system —
            different proof, different install. Live offer page stays at the homepage
            until you choose this layout.
          </p>
          <div className="button-row">
            <StrategyCta>BOOK A STRATEGY SESSION</StrategyCta>
          </div>
        </div>
        <aside className="mock-hero-aside">
          <span className="card-code">VERTICALS</span>
          <ol>
            <li>
              <strong>01</strong> Local Business
            </li>
            <li>
              <strong>02</strong> E-Commerce
            </li>
            <li>
              <strong>03</strong> Launches
            </li>
          </ol>
          <p>
            <SiteLink className="text-link" href="/">
              View live home <Arrow />
            </SiteLink>
          </p>
        </aside>
      </section>

      <TrustBar caption="BRANDS ACROSS LOCAL · E-COMMERCE · LAUNCHES" />

      {(
        [
          ["01", verticalShowcase.local],
          ["02", verticalShowcase.ecommerce],
          ["03", verticalShowcase.launches],
        ] as const
      ).map(([number, vertical]) => (
        <section className="section offer-section" key={vertical.title}>
          <SectionHeading
            number={number}
            eyebrow={vertical.title.toUpperCase()}
            title={vertical.title}
            copy={vertical.copy}
          />
          <div className="case-grid mock-case-grid">
            {vertical.studies.map((study) => (
              <article className="case-card" key={study.href}>
                <div className="case-card-top">
                  <span>{study.eyebrow}</span>
                </div>
                <h3>{study.title}</h3>
                <p>{study.oneLiner}</p>
                <div className="case-proof">
                  <span>PROOF</span>
                  <strong>{study.proof}</strong>
                </div>
                <SiteLink href={study.href}>
                  Read the case study <Arrow />
                </SiteLink>
              </article>
            ))}
          </div>
        </section>
      ))}

      <section className="section offer-section">
        <SectionHeading
          number="04"
          eyebrow="GHL PRODUCTS"
          title="What you can actually buy."
          copy="Names from the live Growth Labs HighLevel product catalogue. Fees stay on the proposal — nothing invented on this page."
        />
        <div className="mock-module-grid">
          {ghlModules.map((module) => (
            <article key={module.code}>
              <span className="card-code">{module.code}</span>
              <h3>{module.title}</h3>
              <p>{module.copy}</p>
            </article>
          ))}
        </div>
        <p className="mock-module-note">
          Also live in GHL: Category King Accelerator, GL website build, Growth retainer,
          platform access. Community product: Category Kings.{" "}
          <CategoryKingsLink>Join Category Kings</CategoryKingsLink>
        </p>
      </section>

      <section className="offer-guarantee grid-bg">
        <span className="section-index">_05</span>
        <Eyebrow>NEXT</Eyebrow>
        <h2>Book a growth strategy. Or learn inside Category Kings.</h2>
        <p>
          Strategy session for the install. Category Kings for the community and the
          operating system without a full engagement.
        </p>
        <div className="button-row" style={{ justifyContent: "center", marginTop: 36 }}>
          <StrategyCta>BOOK A STRATEGY SESSION</StrategyCta>
        </div>
      </section>
    </SiteFrame>
  );
}
