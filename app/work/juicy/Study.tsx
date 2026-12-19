import { AuditButton, Eyebrow, SectionHeading, SiteFrame } from "../../components";
import { JuicyMotion } from "./Motion";
import { JuicyResults } from "./Results";
import { JuicyUgcEmbeds } from "./UgcEmbeds";

function Shot({
  src,
  alt,
  caption,
}: {
  src: string;
  alt: string;
  caption: string;
}) {
  return (
    <figure className="juicy-shot">
      <img src={src} alt={alt} />
      <figcaption>{caption}</figcaption>
    </figure>
  );
}

function Points({ items }: { items: string[] }) {
  return (
    <ul className="juicy-points juicy-reveal">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}

export function JuicyStudy() {
  return (
    <SiteFrame className="work-page juicy-study" homeOnly>
      <JuicyMotion />
      <section className="juicy-film">
        <video autoPlay muted loop playsInline preload="auto" aria-hidden="true">
          <source src="/work/juicy/after-movie.mp4" type="video/mp4" />
        </video>
        <div className="juicy-film-scrim" />
        <div className="juicy-film-copy">
          <Eyebrow>Juicy Fest · Team case study</Eyebrow>
          <h1>
            $30,000,000 <em>In <span>tickets sold</span> from scratch.</em>
          </h1>
          <p>
            Juicy Fest started as an idea. No reputation, and a cautious market after covid.
            Growth Labs advised beside The RAW on the order of work: create the want before a
            ticket existed, then spend only on the creative people were already sharing.
          </p>
        </div>
      </section>

      <JuicyResults />

      <section className="section offer-section">
        <div className="juicy-reveal">
          <SectionHeading
            number="01"
            eyebrow="ABOUT"
            title="About Juicy Fest."
            copy="A hip hop and R&B festival across Australia and New Zealand, built from a concept rather than a track record."
          />
        </div>
        <div className="juicy-split">
          <div className="offer-prose">
            <p>
              The media kit states the starting point in one line. Chaos creates opportunity.
              Zero reputation. Heavy doubt after covid. Built on community and strategy.
            </p>
            <p>
              The feeling was agreed before a media plan existed. Juicy was nostalgic, modern and
              minimal, with energy, attitude, and a culture the audience could already recognise.
              Classic Y2K hip hop and R&amp;B. People did not need a brand explanation. They needed
              to recognise the era, then have a reason to act.
            </p>
            <p>
              Rah and Juicy’s marketing executives held the talent and the influencer
              relationships. Growth Labs worked beside them as strategic advisors: the sequence,
              the rules for spend, and a clear read on what was already working. Over two years
              and sixteen cities, that network engaged 1,000+ influencers.
            </p>
          </div>
          <Points
            items={[
              "No reputation going into 2023.",
              "A cautious market after covid.",
              "Community and a written strategy, before any spend.",
              "Nostalgic, modern, minimal, with energy and attitude.",
              "1,000+ influencers across ANZ.",
            ]}
          />
        </div>
        <div className="juicy-brand-strip">
          <img src="/work/juicy/brand/curated/logo.png" alt="Juicy Fest wordmark" />
          <img
            src="/work/juicy/brand/curated/youtube-avatar.jpg"
            alt="Juicy Fest official YouTube channel mark"
          />
          <img
            src="/work/juicy/brand/curated/linktree-profile.png"
            alt="Juicy Fest Linktree brand profile"
          />
          <img
            src="/work/juicy/brand/curated/linktree-og.jpg"
            alt="Juicy Fest public brand card"
          />
          <img
            src="/work/juicy/brand/curated/poster-2024.png"
            alt="Juicy Fest 2024 lineup poster"
          />
          <img
            src="/work/juicy/brand/curated/poster-pink.png"
            alt="Juicy Fest tropical lineup poster"
          />
        </div>
        <Shot
          src="/work/juicy/kit-2023.jpg"
          alt="Juicy Fest 2023 proof board: crowds, stages and tickets sold on community and strategy"
          caption="Juicy Fest 2023. Zero reputation. Built on community and strategy. 44,000 tickets in four hours. $7M in the spike."
        />
      </section>

      <section className="section offer-section">
        <div className="juicy-reveal">
          <SectionHeading
            number="02"
            eyebrow="UGC + AFTER MOVIES"
            title="The room on camera."
            copy="Official after movies from @Juicy-Fest plus crowd UGC — the culture already making the proof for itself."
          />
        </div>
        <JuicyUgcEmbeds />
        <div className="juicy-trio">
          <Shot
            src="/work/juicy/ugc/stage-01.png"
            alt="Stage and production at Juicy Fest"
            caption="Stage. Production. The night as the product."
          />
          <Shot
            src="/work/juicy/ugc/talent-01.png"
            alt="Talent on stage at Juicy Fest"
            caption="Talent gravity. The reason people already wanted in."
          />
          <Shot
            src="/work/juicy/ugc/crowd-03.png"
            alt="Festival crowd at Juicy Fest"
            caption="The room. Not a boosted post."
          />
        </div>
        <div className="juicy-pair">
          <Shot
            src="/work/juicy/brand/curated/crowd-01.png"
            alt="Juicy Fest crowd packed against the barriers"
            caption="Barrier to barrier. Demand you can photograph."
          />
          <Shot
            src="/work/juicy/brand/curated/wide-01.png"
            alt="Wide shot of the Juicy Fest room"
            caption="Wide of the room. The asset brands actually buy."
          />
        </div>
      </section>

      <section className="section offer-section">
        <div className="juicy-reveal">
          <SectionHeading
            number="03"
            eyebrow="THE LINEUP"
            title="The artists engaged."
            copy="The lineup Juicy took to market once the audience was already paying attention."
          />
        </div>
        <Shot
          src="/work/juicy/deck/04.jpg"
          alt="Juicy Fest Australia and New Zealand lineup poster"
          caption="Australia and New Zealand. The bill that matched the culture sentence."
        />
        <div className="juicy-pair">
          <Shot
            src="/work/juicy/brand/curated/poster-2024.png"
            alt="Juicy Fest 2024 lineup board"
            caption="2024 lineup board — the culture sentence as a poster."
          />
          <Shot
            src="/work/juicy/brand/curated/lineup-poster.jpg"
            alt="Juicy Fest ANZ lineup strip"
            caption="ANZ strip. Sixteen cities across the wider run."
          />
        </div>
      </section>

      <section className="section offer-section">
        <div className="juicy-reveal">
          <SectionHeading
            number="04"
            eyebrow="THE BRIEF"
            title="The brief."
            copy="Build demand from a concept. Spend only while the return holds."
          />
        </div>
        <div className="juicy-split">
          <div className="offer-prose">
            <p>
              The work, shared with Juicy’s marketing executives, was to build the brand from
              scratch. Hype, FOMO and influencers had to produce the first ticket sales on their
              own. Paid media came in after that, on the promos, the influencer creative and the
              show pushes, including early bird.
            </p>
            <p>
              The aim on ads was a 2–3× return. That was the target we managed to, not a result
              claimed as a lifetime average. Spend stayed on only while the return held and the
              audience had not been worn out. When frequency was hit, the burst stopped.
            </p>
          </div>
          <Points
            items={[
              "Four days. A test, not a standing campaign.",
              "$2,000 to $20,000, on creative that had already worked.",
              "A 2–3× return, in key audiences, while profit stayed high.",
              "A health check every four hours.",
              "Stop when frequency is hit.",
            ]}
          />
        </div>
      </section>

      <section className="section offer-section">
        <div className="juicy-reveal">
          <SectionHeading
            number="05"
            eyebrow="BEFORE THE SPEND"
            title="What moved before the ads."
            copy="Films and culture pieces show the difference between a post people like and a piece of culture people forward."
          />
        </div>
        <div className="juicy-pair">
          <Shot
            src="/work/juicy/reel-coogi.jpg"
            alt="Instagram reel insights for a Juicy Fest film"
            caption="24 April. 12 seconds. 40,348 plays. 37,075 accounts reached. 587 shares from 86 likes."
          />
          <Shot
            src="/work/juicy/reel-coming-soon.jpg"
            alt="Social proof from the Juicy Fest launch window"
            caption="Coming-soon energy. Comments and shares before the door fully opened."
          />
        </div>
        <div className="juicy-split">
          <div className="offer-prose">
            <p>
              The April film was a Coogi sweater and a feeling. People shared it about seven times
              more often than they liked it. The audience was talking about a festival that had not
              fully opened.
            </p>
            <p>
              Around those films, the system was rumour, nostalgia and a room. Offline, the same
              culture showed up ringside at Marvel Stadium — Juicy on the floor in a room that was
              already full.
            </p>
          </div>
          <Points
            items={[
              "24 April: 40,348 plays and 587 shares from 86 likes.",
              "Share rate beat vanity likes — that is the creative you put money behind.",
              "Offline: Marvel Stadium, shirts in the room.",
              "1,000+ influencers over the wider run.",
            ]}
          />
        </div>
        <div className="juicy-trio">
          <Shot
            src="/work/juicy/rumour-creative.jpg"
            alt="Designed social creative from the Juicy launch"
            caption="Designed as a creative. Not a borrowed post."
          />
          <Shot
            src="/work/juicy/elons-gym.jpg"
            alt="Culture playlist creative from the Juicy system"
            caption="A real playlist. Culture you can join."
          />
          <Shot
            src="/work/juicy/ugc/hom-can.png"
            alt="Brand activation inside the Juicy room"
            caption="Activation in the room. Sponsorship as a consequence."
          />
        </div>
        <Shot
          src="/work/juicy/grid.jpg"
          alt="Juicy Fest crowd and culture grid"
          caption="The grid the culture lived on."
        />
        <Shot
          src="/work/juicy/marvel-stadium.jpg"
          alt="Juicy Fest staff at ringside inside Marvel Stadium"
          caption="Juicy Fest on the floor at Marvel Stadium."
        />
      </section>

      <section className="section offer-section">
        <div className="juicy-reveal">
          <SectionHeading
            number="06"
            eyebrow="THE SALE"
            title="The sale."
            copy="Live ticketing reads from the onsale. The $7M / 4 hours spike and $30M+ total sit above any single screen."
          />
        </div>
        <div className="juicy-pair">
          <Shot
            src="/work/juicy/desk-early.jpg"
            alt="Early ticketing and social proof from the Juicy onsale"
            caption="Early window. Keen buyers first."
          />
          <Shot
            src="/work/juicy/desk-onsale.jpg"
            alt="On-sale proof from the Juicy ticket spike"
            caption="On sale. City by city, both countries."
          />
        </div>
        <Shot
          src="/work/juicy/desk-anz.jpg"
          alt="New Zealand and Australia ticketing desks on one screen during the Juicy spike"
          caption="A later read, both countries. One moment on the desks — not the full $30M+ total."
        />
        <div className="juicy-split">
          <div className="offer-prose">
            <p>
              The finish that closes the case: $7M in four hours, 44k tickets in the spike, enough
              traffic to stress ticketing, and $30M+ in total ticket sales across the run.
            </p>
          </div>
          <Points
            items={[
              "$7M in the first four hours.",
              "44k tickets in the spike.",
              "2.2 hours that made the pull undeniable.",
              "$30M+ total ticket sales.",
              "1,000+ influencers across the system.",
            ]}
          />
        </div>
      </section>

      <section className="section offer-section">
        <div className="juicy-reveal">
          <SectionHeading
            number="07"
            eyebrow="PAID MEDIA"
            title="How paid was used."
            copy="Paid did not invent the creative. It was applied to work the audience had already picked up."
          />
        </div>
        <div className="juicy-split">
          <div className="offer-prose">
            <p>
              Once a film, an influencer promo or a show angle was moving on social, it was put into
              paid. The ads were the same assets: influencer creative, festival promos, early bird,
              and the specific show.
            </p>
            <p>
              A test was often $2,000 to $20,000 across four days, into key audiences, checked every
              four hours. The aim was a 2–3× return. Keep the burst only while profit stayed high,
              and stop when frequency was hit.
            </p>
          </div>
          <Points
            items={[
              "Same creative the audience was already sharing.",
              "Four-day bursts, not an always-on campaign.",
              "$2,000 to $20,000 into key audiences.",
              "Checked every four hours. Stopped at frequency.",
              "2–3× was the aim we managed to.",
            ]}
          />
        </div>
        <div className="offer-compare-wrap">
          <table className="offer-compare">
            <thead>
              <tr>
                <th scope="col"> </th>
                <th scope="col">A typical festival plan</th>
                <th scope="col">This engagement</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <th scope="row">Starting point</th>
                <td>A lineup, then a media plan.</td>
                <td>A feeling, a written why, and a seven-week sequence.</td>
              </tr>
              <tr>
                <th scope="row">Influencers</th>
                <td>A roster booked close to onsale.</td>
                <td>1,000+ engaged across markets — list built, approached, finalised.</td>
              </tr>
              <tr>
                <th scope="row">Creative</th>
                <td>Ads made to introduce the brand.</td>
                <td>Films the audience was already sharing. Shares beat likes.</td>
              </tr>
              <tr>
                <th scope="row">Paid</th>
                <td>Always on, until the budget ends.</td>
                <td>Four-day bursts. $2,000–$20,000. A 2–3× aim.</td>
              </tr>
              <tr className="offer-compare-highlight">
                <th scope="row">Proof</th>
                <td>Reach.</td>
                <td>$7M / 4 hrs. 44k tickets. $30M+ total.</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section className="section offer-section">
        <div className="juicy-reveal">
          <SectionHeading number="08" eyebrow="THE ENGAGEMENT" title="What the engagement covered." />
        </div>
        <div className="work-result-list">
          {[
            "The brand, from a concept: the feeling, the why, and a culture people could recognise before the lineup.",
            "A written launch sequence across teaser, pre-announce and onsale.",
            "Social creative: nostalgia, rumour, playlists, competitions, merch and the films.",
            "The influencer sequence with Rah and the marketing team — 1,000+ across the run.",
            "The sale, watched live: conversion, tickets, pageviews and which cities were buying.",
            "Paid amplification of creative that was already working, in short bursts, while the return held.",
          ].map((item, index) => (
            <article key={item} className="juicy-reveal">
              <span>{String(index + 1).padStart(2, "0")}</span>
              <p>{item}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="offer-guarantee grid-bg">
        <div className="section-label">
          <span className="section-index">_09</span>
          <Eyebrow>NEXT</Eyebrow>
        </div>
        <h2 className="juicy-reveal">Got an idea, but not sure if the market wants it?</h2>
        <p>
          Book a growth strategy session to apply this exact framework to your situation to
          experience scientific growth for yourself.
        </p>
        <div className="button-row">
          <AuditButton>BOOK A GROWTH STRATEGY SESSION</AuditButton>
        </div>
      </section>
    </SiteFrame>
  );
}
