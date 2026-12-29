// Recovered 2026-12-11 from the live site (growthlabsconsulting.xyz/growth-partnership).
import { categoryKing as model } from "./category-king";

const { standard, king, money } = model;
const pct = (n: number) => `${Number((n * 100).toFixed(2))}%`;
const STANDARD = "Standard service offer";
const KING = "Category King offer";

export function CategoryKingTable() {
  return (
    <div className="offer-compare-wrap">
      <table className="offer-compare">
        <thead>
          <tr>
            <th scope="col"></th>
            <th scope="col">{STANDARD}</th>
            <th scope="col">{KING}</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <th scope="row">Core Offering</th>
            <td data-label={STANDARD}>Sessions sold one by one, generic positioning, each treatment journey bespoke.</td>
            <td data-label={KING}>Signature outcome program in one owned category, with packages pre sold in advance.</td>
          </tr>
          <tr>
            <th scope="row">Monthly Revenue (at 1,000 clicks/month)</th>
            <td data-label={STANDARD}>{`${money(standard.monthlyRevenue)} (${standard.customers} customers × ${money(standard.initialCash)})`}</td>
            <td data-label={KING}>{`${money(king.monthlyRevenue)} (${king.customers} customers × ${money(king.initialCash)})`}</td>
          </tr>
          <tr>
            <th scope="row">MRR</th>
            <td data-label={STANDARD}>$0 (one-off sessions, no recurring commitments)</td>
            <td data-label={KING}>{`${money(king.mrr)} (${king.retained} of ${king.customers} retained × $300/mo)`}</td>
          </tr>
          <tr>
            <th scope="row">ARR (at 1,000 clicks/month)</th>
            <td data-label={STANDARD}>$0 (no recurring revenue — MRR × 12 = 0)</td>
            <td data-label={KING}>{`${money(king.arr)} (MRR ${money(king.mrr)} × 12)`}</td>
          </tr>
          <tr>
            <th scope="row">Ad spend (at 1,000 clicks)</th>
            <td data-label={STANDARD}>{`${money(standard.adSpend)} (${Math.round(standard.impressions).toLocaleString("en-US")} impressions at ${pct(standard.ctr)} CTR, $${standard.costPerVisit} a visit)`}</td>
            <td data-label={KING}>{`${money(king.adSpend)} (${Math.round(king.impressions).toLocaleString("en-US")} impressions at ${pct(king.ctr)} CTR, $${king.costPerVisit} a visit)`}</td>
          </tr>
          <tr>
            <th scope="row">Click-through rate</th>
            <td data-label={STANDARD}>{pct(standard.ctr)}</td>
            <td data-label={KING}>{pct(king.ctr)}</td>
          </tr>
          <tr>
            <th scope="row">On-page conversion rate</th>
            <td data-label={STANDARD}>{pct(standard.optIn)}</td>
            <td data-label={KING}>{pct(king.optIn)}</td>
          </tr>
          <tr>
            <th scope="row">Result per 1,000 clicks</th>
            <td data-label={STANDARD}>{`${standard.members} members → ${standard.customers} customers`}</td>
            <td data-label={KING}>{`${king.members} members → ${king.customers} customers`}</td>
          </tr>
          <tr>
            <th scope="row">Sales conversion rate</th>
            <td data-label={STANDARD}>{`${pct(standard.booked)} booked, ${pct(standard.held)} held, ${pct(standard.close)} of held calls`}</td>
            <td data-label={KING}>{`${pct(king.booked)} booked, ${pct(king.held)} held, ${pct(king.close)} of held calls`}</td>
          </tr>
          <tr>
            <th scope="row">Initial cash collected</th>
            <td data-label={STANDARD}>$2 to $300 (typical entry ~$150)</td>
            <td data-label={KING}>{money(king.initialCash)}</td>
          </tr>
          <tr>
            <th scope="row">30-day cash per customer</th>
            <td data-label={STANDARD}>~$150</td>
            <td data-label={KING}>{money(king.initialCash)}</td>
          </tr>
          <tr>
            <th scope="row">Average 12 month lifetime value (LTV)</th>
            <td data-label={STANDARD}>~$500</td>
            <td data-label={KING}>{king.value}</td>
          </tr>
          <tr>
            <th scope="row">Refund / complaint rate</th>
            <td data-label={STANDARD}>5% (erodes the cash in, no breathing room)</td>
            <td data-label={KING}>5% (Despite some misses with our offer, our increased conversions allow plenty of breathing room)</td>
          </tr>
          <tr>
            <th scope="row">Customer acquisition cost (CAC)</th>
            <td data-label={STANDARD}>{standard.cac} — higher than 30-day cash <strong>and</strong> higher than LTV</td>
            <td data-label={KING}>{`${king.cac} — below the ${king.value} lifetime value`}</td>
          </tr>
          <tr>
            <th scope="row">Scales on cold traffic and paid ads?</th>
            <td data-label={STANDARD}><strong>No.</strong> Every bought customer loses money</td>
            <td data-label={KING}><strong>Yes, at this end of the band.</strong> A {king.cac} cost against a {king.value} lifetime value. The band’s midpoint is 0.33:1.</td>
          </tr>
          <tr>
            <th scope="row">Founder mindset</th>
            <td data-label={STANDARD}>Ads don’t work. Business is a grind.</td>
            <td data-label={KING}>I can scale as much as I want. My customers get great results.</td>
          </tr>
          <tr>
            <th scope="row">Annual revenue (at 1,000 clicks/month, × 12)</th>
            <td data-label={STANDARD}>{money(standard.annualRevenue)}</td>
            <td data-label={KING}>{money(king.annualRevenue)}</td>
          </tr>
          <tr className="offer-compare-highlight">
            <th scope="row">Annual revenue difference</th>
            <td data-label={STANDARD}>—</td>
            <td data-label={KING}>{`+${money(model.annualDifference)} a year vs the standard offer`}</td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}
