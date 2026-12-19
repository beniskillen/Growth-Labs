import type { CaseStudy } from "../types";

/**
 * YouFoodz — E-Commerce aesthetic lead.
 * Evidence: Psycho Strategy Media Kit PDF p.14 — freedom repositioning;
 * $21M monthly revenue in 4 years. Team launch-role. No ROAS invented.
 * Public naming: cleared by Ben 17 Dec 2026.
 */
export const study = {
  slug: "youfoodz",
  vertical: "ecommerce",
  servicesUsed: [
    "Category positioning",
    "Launch packaging",
    "Sponsorship / talent (team portfolio)",
  ],
  meta: {
    title: "YouFoodz — Positioning beats product polish",
    description:
      "Team launch-role on the YouFoodz repositioning: weight-loss meals to freedom. Psycho Strategy Media Kit: $21M monthly revenue in 4 years. Not a solo Growth Labs delivery claim.",
  },
  card: {
    eyebrow: "E-Commerce · Team launch-role",
    title: "YouFoodz — Sell freedom, not another meal tray",
    oneLiner:
      "Part of the launch team on the repositioning that mattered. Weight-loss meals became freedom. Media kit: $21M monthly revenue in 4 years. Launch-role only.",
    proof: "$21M monthly · 4 years · Launch-team seat",
  },
  hero: {
    eyebrow: "E-Commerce · Category proof",
    titleBefore: "The product was fine.",
    titleEm: "The category was wrong.",
    lead: "YouFoodz is the E-Commerce lead on this site for a reason: it shows what happens when the offer stops selling a tray and starts selling a life. This is a team launch-role case from the Psycho Strategy / RAW network kit. Growth Labs does not claim the P&L. The lesson is public and useful: positioning moves the market when the category story is broken.",
    proof: [
      ["$21M", "Monthly revenue in 4 years (Psycho Strategy Media Kit)."],
      ["4 years", "Window on that company frame."],
      ["Freedom", "The category shift: out of weight-loss, into lifestyle."],
      ["Launch team", "Attribution: part of the team — not founder or operator."],
    ],
    panelKicker: "THE MOVE",
    panelStat: "Freedom",
    panelLabel: "Not another diet meal.",
    caption: "Team launch-role · Psycho Strategy Media Kit",
  },
  snapshot: {
    caption:
      "Ready meals were crowded. Selling calories and macros put YouFoodz in a comparison war. The team move was to own a different sentence: freedom from cooking, not another diet plan. The revenue figure below is from the Psycho Strategy Media Kit — labelled clearly so it is not mistaken for a Growth Labs guarantee.",
    rows: [
      {
        metric: "Category story",
        before: "Weight-loss / healthy meals. Easy to compare on price and macros.",
        after: "Freedom — time back, life quality, meals that fit a busy week.",
      },
      {
        metric: "Revenue / value",
        before: "Unknown · not claimed as a Growth Labs baseline.",
        after: "$21M monthly revenue in 4 years (Media Kit · launch-team only).",
      },
      {
        metric: "Attribution",
        before: "Would look like a solo agency win if written carelessly.",
        after: "Team launch-role. Never founded / operated / owned the P&L.",
      },
    ],
  },
  challenge: {
    eyebrow: "THE CHALLENGE",
    title: "A good product stuck in a crowded category sentence.",
    copy: [
      "Meal delivery is full of trays that look the same. When the offer is 'healthy meals for weight loss,' every competitor can undercut on price, calories or macros. The buyer is shopping a commodity.",
      "The kit also notes operational constraints (shelf life, refrigeration) that made the category fight harder — the positioning had to carry the offer, not the tray alone.",
    ],
    bullets: [
      "Category language invited price and macro comparisons.",
      "Lifestyle buyers were not hearing a reason to care beyond a diet plan.",
      "Launch work had to reframe the offer without inventing a fake ops claim.",
    ],
  },
  diagnosis: {
    title: "This was a positioning leak wearing a product costume.",
    copy: "When every brand sells the tray, the auction taxes the same words. The fix was not another SKU. It was one sentence the market could repeat: freedom. That is the Category King pattern in E-Commerce — own the outcome, not the inventory.",
    rule: "If the market can swap you for a cheaper tray, you do not have a category. You have a SKU.",
  },
  leaks: [
    {
      number: "01",
      title: "Interest leak — weak category story",
      body: "Weight-loss meals compete on the same brief. Freedom is a different brief. Until the story changed, attention did not stick.",
      metric: "Category sentence interchangeable",
    },
    {
      number: "02",
      title: "Offer leak — product features as the pitch",
      body: "Macros and menus are proof, not the offer. The offer is the life the buyer gets back.",
      metric: "Features without a named outcome",
    },
    {
      number: "03",
      title: "Attribution leak — easy to over-claim",
      body: "Team launch work becomes fiction the moment one person claims the company revenue. Keep the seat honest.",
      metric: "Launch-role · not P&L owner",
    },
  ],
  shift:
    "Stop selling ready meals as a diet. Sell freedom — time, quality of life, a week that runs without the kitchen.",
  categoryLayers: [
    ["One niche", "Busy people who care about health and hate cooking theatre."],
    ["One offer", "Freedom from the meal problem — not another weight-loss SKU."],
    ["One funnel", "Brand + launch demand into repeat purchase. Details stay with the company."],
    ["One number", "$21M monthly in 4 years — Media Kit frame, launch-team seat."],
  ],
  thesis: {
    eyebrow: "THE THESIS",
    title: "In E-Commerce, the category sentence is the growth system.",
  },
  processIntro:
    "What the Psycho Strategy Media Kit supports: a repositioning from weight-loss meals to freedom, with a launch-team seat, and $21M monthly revenue in 4 years. What it does not support: Growth Labs as operator of YouFoodz, or invented ROAS / CAC.",
  moves: [
    {
      code: "01",
      step: "Diagnose",
      title: "Name the wrong category",
      copy: [
        "Weight-loss meals put the brand in a crowded aisle. The diagnosis was the sentence, not the kitchen.",
      ],
    },
    {
      code: "02",
      step: "Engineer",
      title: "Rewrite the offer as freedom",
      copy: [
        "Freedom is specific enough to own and broad enough to scale. Product proof still mattered. It stopped leading.",
      ],
    },
    {
      code: "03",
      step: "Activate",
      title: "Launch with the new story",
      copy: [
        "Launch-team work sat under that story. Channel metrics beyond the Media Kit frame are not claimed here.",
      ],
    },
    {
      code: "04",
      step: "Measure",
      title: "Keep the claim honest",
      copy: [
        "Media Kit: $21M monthly revenue in 4 years. Seat: launch team. ROAS and spend: unknown.",
      ],
    },
  ],
  quote:
    "Positioning beats product polish when the category narrative is wrong. That is the YouFoodz lesson for every E-Commerce offer we diagnose.",
  comparisonLabel: "WHY THE CATEGORY SHIFT MATTERS",
  comparisonHeaders: ["Diet meal brand", "Freedom category"] as const,
  comparison: [
    ["Buyer hears", "Another healthy tray", "Time and life quality back"],
    ["Compete on", "Price · macros · menus", "Outcome ownership"],
    ["Scale path", "Discount the tray", "Own the sentence, then pour demand"],
    ["Risk if mis-sold", "Commodity auction", "Story without fulfilment — still fails"],
  ],
  resultsTitle: "What we can stand behind",
  results: [
    "Psycho Strategy Media Kit: $21M monthly revenue in 4 years after the freedom repositioning.",
    "Category shift documented: weight-loss meals → freedom.",
    "Attribution locked: team launch-role. Not a solo Growth Labs client win.",
    "Unknown / not claimed: ROAS, CAC, MER, ad spend. Team-kit README extras not in PDF text are not published here.",
  ],
  now: {
    eyebrow: "HOW TO READ THIS",
    title: "Use it as an E-Commerce pattern, not a borrowed scoreboard.",
    intro:
      "This page exists so Local, E-Commerce and Launches each have a clear proof shape. YouFoodz leads E-Commerce because the mechanism is clear: category first. Public naming cleared.",
    copy: [
      "Source path on Ben’s Mac: team-kit Psycho-Strategy-Media-Kit.pdf (and Sales copy). Prefer PDF-backed figures only.",
      "If you need a Growth Labs install pattern for E-Commerce, start with Strategy & plan, offer clarity, CRM journey, then creative and ads modules from the live GHL product set — scoped on the call.",
    ],
    facts: [
      ["Attribution", "Team launch-role · Media Kit"],
      ["Primary lesson", "Category sentence before media spend"],
      ["Evidence gap", "Channel-level metrics unknown"],
      ["Site role", "E-Commerce vertical lead · naming OK"],
    ],
  },
  close: {
    title: "Want the same read on your offer?",
    copy: "Thirty minutes. We name the category sentence, the leak, and whether E-Commerce, Local or Launches is the right install. No invented metrics.",
  },
  pathway: {
    aria: "YouFoodz category pathway",
    steps: [
      ["01", "Wrong aisle", ["Weight-loss meals", "Commodity compare"]],
      ["02", "Named outcome", ["Freedom", "Life quality"]],
      ["03", "Launch seat", ["Team role", "Honest claim"]],
      ["04", "Company frame", ["$21M monthly", "Within 4 years"]],
    ],
  },
} satisfies CaseStudy;
