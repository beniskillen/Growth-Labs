import { AuditButton, Eyebrow, SiteFrame } from "../../components";
import { JuicyResults } from "./Results";

export function JuicyGate({ error }: { error: boolean }) {
  return (
    <SiteFrame className="work-page" homeOnly>
      <article className="juicy-gate">
        <Eyebrow>Viral Event · Case study</Eyebrow>
        <h1>Available on request.</h1>
        <JuicyResults name="Viral Event" />
        <p>
          The method behind these numbers is available on request. Book a
          growth strategy session and list the Viral Event case study on the
          booking.
        </p>
        <AuditButton>BOOK A GROWTH STRATEGY SESSION</AuditButton>
        <form action="/work/juicy/unlock" method="post">
          <label htmlFor="juicy-password">Already have the password</label>
          <input
            id="juicy-password"
            name="password"
            type="password"
            autoComplete="off"
            required
          />
          <button className="button" type="submit">
            <span>Open the study</span>
          </button>
          {error ? (
            <p role="alert">
              That password does not open this study. Book a growth strategy
              session and list the Viral Event case study on the booking.
            </p>
          ) : null}
        </form>
      </article>
    </SiteFrame>
  );
}
