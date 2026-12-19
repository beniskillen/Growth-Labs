import type { Metadata } from "next";
import { Arrow, AuditButton, PageHero, SiteFrame } from "../components";
import { SiteLink } from "../SiteLink";
import { withAssetPath } from "../studio/paths";
import { AnimatedStat } from "./AnimatedStat";
import { studies } from "./catalog";

export const metadata: Metadata = {
  title: "Case studies",
  description:
    "Team and operator case studies. Juicy, Youfoodz and the Category King work — proof first, roles explicit.",
};

export default function WorkIndex() {
  return (
    <SiteFrame>
      <PageHero
        eyebrow="WORK"
        title={
          <>
            Proof first. <em>Roles explicit.</em>
          </>
        }
        copy="Team case studies with The RAW sit beside operator seats. MTP Health is the flagship system story. Juicy is the culture spike. Every card leads with the number we will actually stand behind."
        action={<AuditButton>BOOK A STRATEGY SESSION</AuditButton>}
      />
      <section className="section offer-section">
        <div className="case-grid case-grid-premium">
          {studies.map((study) => (
            <article className="case-card case-card-premium" key={study.href}>
              <div className="case-card-top">
                <span>{study.eyebrow}</span>
              </div>
              <h3 className="case-card-highlight">
                {(study.highlight || study.proof).split(" · ").map((part, index, parts) => (
                  <span key={`${study.href}-${part}`}>
                    <AnimatedStat value={part.trim()} />
                    {index < parts.length - 1 ? <span className="case-card-sep"> · </span> : null}
                  </span>
                ))}
              </h3>
              <p className="case-card-title">{study.title}</p>
              <p>{study.oneLiner}</p>
              {study.image ? (
                <figure className="case-card-media">
                  <img src={withAssetPath(study.image)} alt="" loading="lazy" />
                </figure>
              ) : null}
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
    </SiteFrame>
  );
}
