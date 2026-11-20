import { AuditButton, Eyebrow, SectionHeading, SiteFrame } from "../../components";
import { JuicyMotion } from "./Motion";
import { JuicyResults } from "./Results";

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
        <video
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          aria-hidden="true"
        >
          <source src="/work/juicy/after-movie.mp4" type="video/mp4" />
        </video>
        <div className="juicy-film-scrim" />
        <div className="juicy-film-copy">
          <Eyebrow>Juicy Fest · 2023</Eyebrow>
          <h1>
            $30,000,000 <em>In <span>tickets sold</span> from scratch.</em>
          </h1>
          <p>
            Juicy Fest started as an idea. No reputation, and a cautious market
            after covid. Growth Labs advised the marketing team on the order of
            work: create the want before a ticket existed, then spend only on
            the creative people were already sharing.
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
              The media kit states the starting point in one line. Chaos creates
              opportunity. Zero reputation. Heavy doubt after covid. Built on
              community and strategy.
            </p>
            <p>
              The feeling was agreed before a media plan existed. Juicy was
              nostalgic, modern and minimal, with energy, attitude, and a
              culture the audience could already recognise. Classic Y2K hip hop
              and R&amp;B. People did not need a brand explanation. They needed
              to recognise the era, then have a reason to act.
            </p>
            <p>
              Rah and Juicy’s marketing executives held the talent and the
              influencer relationships. Growth Labs worked beside them as
              strategic advisors: the sequence, the rules for spend, and a clear
              read on what was already working.
            </p>
          </div>
          <Points
            items={[
              "No reputation going into 2023.",
              "A cautious market after covid.",
              "Community and a written strategy, before any spend.",
              "Nostalgic, modern, minimal, with energy and attitude.",
              "Classic Y2K hip hop and R&B.",
            ]}
          />
        </div>
        <Shot
          src="/work/juicy/kit-2023.jpg"
          alt="Juicy Fest 2023 proof board: 100,000 tickets sold, crowds, stages and the line that the brand was built on community and strategy"
          caption="Juicy Fest 2023. Zero reputation. Built on community and strategy. 44,000 tickets in four hours."
        />
      </section>

      <section className="section offer-section">
        <div className="juicy-reveal">
          <SectionHeading
            number="02"
            eyebrow="THE LINEUP"
            title="The artists engaged."
            copy="The lineup Juicy took to market once the audience was already paying attention."
          />
        </div>
        <Shot
          src="/work/juicy/deck/04.jpg"
          alt="Juicy Fest Australia and New Zealand 2025 lineup poster. Ludacris, Akon, Keyshia Cole, Jeremih, Omarion, Fat Joe, Twista and the rest of the bill."
          caption="Australia and New Zealand, 2025. Ludacris, Akon, Keyshia Cole, Jeremih, Omarion, Fat Joe, Twista and the rest of the bill."
        />
      </section>

      <section className="section offer-section">
        <div className="juicy-reveal">
          <SectionHeading
            number="03"
            eyebrow="THE BRIEF"
            title="The brief."
            copy="Build demand from a concept. Spend only while the return holds."
          />
        </div>
        <div className="juicy-split">
          <div className="offer-prose">
            <p>
              The work, shared with Juicy’s marketing executives, was to build
              the brand from scratch. Hype, FOMO and influencers had to produce
              the first ticket sales on their own. Paid media came in after
              that, on the promos, the influencer creative and the show pushes,
              including early bird.
            </p>
            <p>
              The aim on ads was a 2–3× return. That was the target we managed
              to, not a result claimed as a lifetime average. Spend stayed on
              only while the return held and the audience had not been worn
              out. When frequency was hit, the burst stopped.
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
            number="04"
            eyebrow="THE LAUNCH"
            title="The launch."
            copy="A ten-week operating grid sat under a seven-week public launch, from 21 April to 2 June. The written goal was to sell out the tickets and the NFTs in announcement week."
          />
        </div>
        <div className="juicy-pair">
          <Shot
            src="/work/juicy/roadmap-phases.jpg"
            alt="Three-column launch roadmap. Teasers from 21 April to 7 May, pre-announcement from 8 May to 21 May, and lineup announcement and launch from 22 May to 2 June."
            caption="Three stages. Tease, then pre-announce, then name it and open the door."
          />
          <Shot
            src="/work/juicy/roadmap-grid.jpg"
            alt="Weekly launch grid from early April to 5 June, covering influencers, tickets, NFTs, merch, the website, content, email and organic social."
            caption="The same plan, week by week, across influencers, content, the site and the sale."
          />
        </div>
        <ol className="offer-rail">
          <li className="juicy-reveal">
            <span>01</span>
            <div>
              <em>21 April – 7 May · Teasers</em>
              <h3>Hints, not the lineup.</h3>
              <ul className="juicy-points">
                <li>Teaser tiles and music edits, with no lineup attached.</li>
                <li>Nostalgia, culture references and festival hints.</li>
                <li>Content shoots, and merch ordered before a ticket was on sale.</li>
              </ul>
            </div>
          </li>
          <li className="juicy-reveal">
            <span>02</span>
            <div>
              <em>8 May – 21 May · Pre-announcement</em>
              <h3>Turn the hint into a conversation.</h3>
              <ul className="juicy-points">
                <li>Festival hype, NFT hype and merch teasers.</li>
                <li>Mash-ups, DJ features, a PR release and the first collaborations.</li>
                <li>The “coming soon” film sat in this window.</li>
              </ul>
            </div>
          </li>
          <li className="juicy-reveal">
            <span>03</span>
            <div>
              <em>22 May – 2 June · Announcement and launch</em>
              <h3>Name it, then open the door.</h3>
              <ul className="juicy-points">
                <li>Artist features, lineup mash-ups and the promo films.</li>
                <li>Whitelist, competitions, giveaways and partner collaborations.</li>
                <li>Announcement on 23 May. NFTs on 1 June. Tickets on 2 June.</li>
              </ul>
            </div>
          </li>
        </ol>
        <div className="juicy-split">
          <div className="offer-prose">
            <p>
              The influencer plan was its own row, run with Rah, not a blast in
              the week of onsale. The website followed the same order. Branding
              first. Tickets last.
            </p>
          </div>
          <Points
            items={[
              "Build the list. Approach. Finalise.",
              "New Zealand and Australia, then the US.",
              "Website: branding, 3D artwork, a teaser page with a sign-up.",
              "The full site went live before the ticket launch, not after it.",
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
            copy="Two films, six weeks apart, show the difference between a post people like and a piece of culture people forward."
          />
        </div>
        <div className="juicy-pair">
          <Shot
            src="/work/juicy/reel-coogi.jpg"
            alt="Instagram reel insights for a 12-second Juicy Fest film on 24 April. 40,348 plays, 37,075 accounts reached, 587 shares and 86 likes."
            caption="24 April. 12 seconds. 40,348 plays. 37,075 accounts reached. 587 shares from 86 likes."
          />
          <Shot
            src="/work/juicy/reel-coming-soon.jpg"
            alt="Instagram reel insights for the 8 May coming-soon film. 215,926 plays, 3,741 likes, 6,142 comments and 5,955 shares."
            caption="8 May. “The cat’s out of the bag.” 215,926 plays. 6,142 comments. 5,955 shares. 3,741 likes."
          />
        </div>
        <div className="juicy-split">
          <div className="offer-prose">
            <p>
              The April film was a Coogi sweater and a feeling. People shared it
              about seven times more often than they liked it. By 8 May the
              coming-soon film had 215,926 Instagram and Facebook plays, and
              the comments outran the likes. The audience was talking about a
              festival that had not fully opened.
            </p>
            <p>
              Around those films, the system was rumour, nostalgia and a room.
              One piece was designed as a post in a famous name, promising that
              gym playlists would be swapped for the Juicy Fest R&amp;B
              playlist. It was made for the campaign. It was not a borrowed
              post. Under it sat a real playlist, Elon’s Gym: three and a half
              hours of the festival’s gym tracks, already collecting likes
              within a few hours.
            </p>
            <p>
              The same culture was taken offline. A Twista film, presented in a
              University of Melbourne lecture theatre. Juicy Fest on the floor
              at Marvel Stadium, ringside, in a room that was already full.
            </p>
          </div>
          <Points
            items={[
              "24 April: 40,348 plays and 587 shares from 86 likes.",
              "8 May: 215,926 plays, 6,142 comments and 5,955 shares.",
              "A designed rumour, then a real three-and-a-half-hour playlist.",
              "Offline: University of Melbourne, then Marvel Stadium.",
            ]}
          />
        </div>
        <div className="juicy-trio">
          <Shot
            src="/work/juicy/rumour-creative.jpg"
            alt="Designed social creative: a post about gym playlists, set over a Juicy Fest portrait."
            caption="Designed as a creative. Not a borrowed post."
          />
          <Shot
            src="/work/juicy/elons-gym.jpg"
            alt="Instagram story of a Spotify playlist titled Elon’s Gym, three and a half hours of Juicy Fest gym tracks."
            caption="Elon’s Gym. Three and a half hours. A real playlist."
          />
          <Shot
            src="/work/juicy/twista-melbourne.jpg"
            alt="A presenter in a University of Melbourne lecture theatre with a large Twista visual on the screen."
            caption="Presented in a room. University of Melbourne."
          />
        </div>
        <Shot
          src="/work/juicy/grid.jpg"
          alt="Juicy Fest Instagram grid: sneakers, a giveaway tile, R&B portraiture, Coogi colour and nostalgic culture edits."
          caption="The grid the culture lived on. Sneakers, giveaways, portraiture, Coogi colour."
        />
        <Shot
          src="/work/juicy/marvel-stadium.jpg"
          alt="Juicy Fest staff at ringside inside Marvel Stadium, shirts visible, crowd in the stands."
          caption="Juicy Fest on the floor at Marvel Stadium."
        />
      </section>

      <section className="section offer-section">
        <div className="juicy-reveal">
          <SectionHeading
            number="06"
            eyebrow="THE SALE"
            title="The sale."
            copy="The screens below are live reads from the onsale. They are not the company total. The 100,000 tickets are the 2023 result in the media kit."
          />
        </div>
        <div className="juicy-pair">
          <Shot
            src="/work/juicy/desk-early.jpg"
            alt="Two live ticketing dashboards on one screen. One reads $69,583 and 347 tickets at 11.92% conversion. The other reads $44,575 and 235 tickets at 12.25%."
            caption="Early read. $69,583 and 347 tickets at 11.92%. Beside it, $44,575 and 235 tickets at 12.25%."
          />
          <Shot
            src="/work/juicy/desk-onsale.jpg"
            alt="On-sale dashboards. One window shows $176,595, 865 tickets and 13.96% conversion. The other shows $367,263, 1,777 tickets and 14.67% conversion."
            caption="On sale. $176,595 and 865 tickets at 13.96%. The other window: $367,263 and 1,777 tickets at 14.67%."
          />
        </div>
        <Shot
          src="/work/juicy/desk-anz.jpg"
          alt="New Zealand and Australia ticketing desks on one screen. Ticketspace shows $4,342,114, 18,466 tickets and 7.50% conversion. Ticketbooth shows $1,731,907, 7,943 tickets and 6.56% conversion."
          caption="A later read, both countries. New Zealand: $4,342,114 and 18,466 tickets at 7.50%. Australia: $1,731,907 and 7,943 tickets at 6.56%."
        />
        <div className="juicy-split">
          <div className="offer-prose">
            <p>
              Early windows converted between about 12% and 14.7%. Once the
              sale was open wide, New Zealand sat at 7.50% and Australia at
              6.56%, on a much larger number of pageviews. The keenest buyers
              came first. The wider audience still bought, city by city, in
              both countries.
            </p>
            <p>
              The finish recorded in the media kit is the one that closes the
              case: 100,000 tickets, 44,000 of them in four hours, and enough
              traffic to crash the ticketing websites. Eight cities across
              Australia and New Zealand.
            </p>
          </div>
          <Points
            items={[
              "Early: $69,583 and 347 tickets at 11.92%. Next to it, $44,575 and 235 tickets at 12.25%.",
              "On sale: $176,595 and 865 tickets at 13.96%. The other window, $367,263 and 1,777 tickets at 14.67%.",
              "Later read: New Zealand $4,342,114 and 18,466 tickets. Australia $1,731,907 and 7,943 tickets.",
              "That later screen totals $6,074,021 and 26,409 tickets. One moment. Not the 100,000.",
              "Media kit finish: 100,000 tickets. 44,000 in four hours. Ticketing sites down.",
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
              Once a film, an influencer promo or a show angle was moving on
              social, it was put into paid. The ads were the same assets:
              influencer creative, festival promos, early bird, and the
              specific show. Making a new concept for the ads was not the
              habit.
            </p>
            <p>
              A test was often $2,000 to $20,000 across four days, into key
              audiences, checked every four hours. The aim was a 2–3× return.
              The operating rule was stricter: keep the burst only while profit
              stayed high, and stop when frequency was hit.
            </p>
            <p>
              The order is the case. A feeling, then a written launch, then
              culture people forwarded, then a sale that converted in the teens
              while it was still quiet, then paid on the pieces that had earned
              it.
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
                <td data-label="A typical festival plan">A lineup, then a media plan.</td>
                <td data-label="This engagement">A feeling, a written why, and a seven-week sequence.</td>
              </tr>
              <tr>
                <th scope="row">Influencers</th>
                <td data-label="A typical festival plan">A roster booked close to onsale.</td>
                <td data-label="This engagement">A list built, approached and finalised, then New Zealand, Australia and the US.</td>
              </tr>
              <tr>
                <th scope="row">Creative</th>
                <td data-label="A typical festival plan">Ads made to introduce the brand.</td>
                <td data-label="This engagement">Films the audience was already sharing. 587 shares from 86 likes, then 5,955 shares.</td>
              </tr>
              <tr>
                <th scope="row">Paid</th>
                <td data-label="A typical festival plan">Always on, until the budget ends.</td>
                <td data-label="This engagement">Four-day bursts. $2,000–$20,000. A 2–3× aim. A check every four hours.</td>
              </tr>
              <tr className="offer-compare-highlight">
                <th scope="row">Proof</th>
                <td data-label="A typical festival plan">Reach.</td>
                <td data-label="This engagement">100,000 tickets. 44,000 in four hours. Ticketing sites down.</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section className="section offer-section">
        <div className="juicy-reveal">
          <SectionHeading
            number="08"
            eyebrow="THE ENGAGEMENT"
            title="What the engagement covered."
          />
        </div>
        <div className="work-result-list">
          {[
            "The brand, from a concept: the feeling, the why, and a culture people could recognise before the lineup.",
            "A written launch: three stages across seven weeks, with tickets and NFTs aimed at announcement week.",
            "Social creative: nostalgia, rumour, playlists, competitions, merch and the films.",
            "The influencer sequence, with Rah and the marketing team: build, approach, finalise, then market by market.",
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

      <section className="section offer-section">
        <div className="juicy-reveal">
          <SectionHeading
            number="09"
            eyebrow="SPONSORSHIP"
            title="The sponsorship deck."
            copy="Juicy Fest 2025. The partnership ask, the lineup, and the room a sponsor was buying."
          />
        </div>
        <div className="juicy-deck">
          {Array.from({ length: 13 }, (_, index) => {
            const page = String(index + 1).padStart(2, "0");
            return (
              <img
                key={page}
                src={`/work/juicy/deck/${page}.jpg`}
                alt={`Juicy Fest 2025 sponsorship deck, page ${index + 1} of 13`}
              />
            );
          })}
        </div>
        <p className="juicy-deck-link">
          <a href="/work/juicy/juicy-2025-sponsorship-deck.pdf">
            Open the sponsorship deck
          </a>
        </p>
      </section>

      <section className="section offer-section">
        <div className="juicy-reveal">
          <SectionHeading
            number="10"
            eyebrow="AD CREATIVE"
            title="The units the tags sat on."
            copy="Artist posts and story frames from the Frend system. This is the work paid was allowed to amplify."
          />
        </div>
        <div className="juicy-gallery">
          {[
            ["mario.jpg", "Mario. Feed post for Australia and New Zealand.", "Mario"],
            ["tpain.jpg", "T-Pain. Feed post.", "T-Pain"],
            ["tpain-group.jpg", "T-Pain, three frames. Feed post.", "T-Pain group"],
            ["name-frame.jpg", "The name, set as a feed post.", "Juicy Fest name frame"],
            ["timeline-background.jpg", "Timeline background.", "Timeline background"],
            ["story-background.jpg", "Story background.", "Story background"],
            ["story-frame.png", "Story frame, ready for a clip.", "Story frame"],
          ].map(([file, caption, alt]) => (
            <figure key={file}>
              <img src={`/work/juicy/gallery/${file}`} alt={alt} />
              <figcaption>{caption}</figcaption>
            </figure>
          ))}
        </div>
        <p className="juicy-deck-link">
          <a href="/work/juicy/frend-juicyfest-style-guide.pdf">
            Open the style guide
          </a>
        </p>
      </section>

      <section className="offer-guarantee grid-bg">
        <div className="section-label">
          <span className="section-index">_11</span>
          <Eyebrow>NEXT</Eyebrow>
        </div>
        <h2 className="juicy-reveal">Got an idea, but not sure if the market wants it?</h2>
        <p>
          Book a growth strategy session to apply this exact framework to your
          situation to experience scientific growth for yourself.
        </p>
        <div className="button-row">
          <AuditButton>BOOK A GROWTH STRATEGY SESSION</AuditButton>
        </div>
      </section>
    </SiteFrame>
  );
}
