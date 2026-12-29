// Recovered 2026-12-11 from the live site (growthlabsconsulting.xyz/growth-partnership).
// The original file was lost; every figure below reproduces the live page exactly.
// Worked example: allied health, 1,000 clicks read at the two ends of the
// low-ticket community funnel.

const money = (n: number) => `$${Math.round(n).toLocaleString("en-US")}`;

type FunnelInput = {
  clicks: number;
  ctr: number; // click-through rate
  optIn: number; // on-page conversion (join) rate
  booked: number; // share of members who book a call
  held: number; // share of booked calls that are held
  close: number; // share of held calls that become customers
  costPerVisit: number;
  initialCash: number;
};

function funnel(input: FunnelInput) {
  const members = input.clicks * input.optIn;
  const customers = members * input.booked * input.held * input.close;
  const adSpend = input.clicks * input.costPerVisit;
  const impressions = input.clicks / input.ctr;
  const monthlyRevenue = customers * input.initialCash;
  return {
    ...input,
    members: Math.round(members),
    customersRaw: customers,
    customers: String(Number(customers.toFixed(3))),
    adSpend,
    impressions,
    monthlyRevenue,
    annualRevenue: monthlyRevenue * 12,
    cac: money(adSpend / customers),
  };
}

const standard = funnel({
  clicks: 1000,
  ctr: 0.005,
  optIn: 0.02,
  booked: 0.11,
  held: 0.8,
  close: 0.2,
  costPerVisit: 3,
  initialCash: 150,
});

const kingBase = funnel({
  clicks: 1000,
  ctr: 0.01,
  optIn: 0.06,
  booked: 0.2,
  held: 0.8,
  close: 0.2,
  costPerVisit: 1,
  initialCash: 1500,
});

const retained = kingBase.customersRaw / 2;
const mrr = retained * 300;

const king = {
  ...kingBase,
  value: money(1500),
  retained: String(Number(retained.toFixed(3))),
  mrr,
  arr: mrr * 12,
};

export const categoryKing = {
  standard,
  king,
  annualDifference: king.annualRevenue - standard.annualRevenue,
  money,
};
