export const trustBrands = [
  { name: "Bybit", src: "/trustbar/bybit.svg", nucleus: "/trustbar/nucleus/bybit.png" },
  {
    name: "Your Corner 360",
    src: "/trustbar/your-corner-360.svg",
    nucleus: "/trustbar/nucleus/your-corner-360.svg",
  },
  {
    name: "Fortem Media",
    src: "/trustbar/fortem-media.png",
    nucleus: "/trustbar/nucleus/fortem-media.png",
  },
  {
    name: "The Collective Solution",
    src: "/trustbar/the-collective-solution.png",
    nucleus: "/trustbar/nucleus/the-collective-solution.png",
  },
  {
    name: "3x3 Australia",
    src: "/trustbar/3x3-australia.svg",
    nucleus: "/trustbar/nucleus/3x3-australia.png",
  },
  {
    name: "MTP Health",
    src: "/trustbar/mtp-health.svg",
    nucleus: "/trustbar/nucleus/mtp-health.png",
  },
  {
    name: "Juicy Festival",
    src: "/trustbar/juicy-festival.svg",
    nucleus: "/trustbar/nucleus/juicy-festival.png",
  },
] as const;

export const innerShell = [
  {
    id: "impressions",
    label: "Impressions",
    shell: 1 as const,
    theta: -Math.PI / 2,
    phi: 0.1,
    speed: 0.22,
    question: "Are enough right-fit people seeing the offer?",
    layer: "ATTENTION",
  },
  {
    id: "uvs",
    label: "UV's",
    shell: 1 as const,
    theta: Math.PI,
    phi: -0.16,
    speed: 0.18,
    question: "Is unique demand actually landing on the property?",
    layer: "ATTENTION",
  },
  {
    id: "ctr",
    label: "CTR %",
    shell: 1 as const,
    theta: Math.PI * 0.28,
    phi: 0.2,
    speed: 0.26,
    question: "Does the message turn attention into intent?",
    layer: "ATTENTION",
  },
] as const;

export const outerShell = [
  {
    id: "cac",
    label: "CAC",
    shell: 2 as const,
    theta: Math.PI * 0.92,
    phi: 0.08,
    speed: -0.14,
    question: "What does it really cost to acquire a customer?",
    layer: "ECONOMICS",
  },
  {
    id: "ltv",
    label: "LTV",
    shell: 2 as const,
    theta: Math.PI / 2,
    phi: -0.14,
    speed: -0.11,
    question: "What is a customer worth after the first purchase?",
    layer: "ECONOMICS",
  },
  {
    id: "cvr",
    label: "Page CVR %",
    shell: 2 as const,
    theta: 0.06,
    phi: 0.18,
    speed: -0.16,
    question: "Does the path convert qualified intent into a client?",
    layer: "ECONOMICS",
  },
] as const;

export const valenceMetrics = [...innerShell, ...outerShell];

export type ValenceMetricId = (typeof valenceMetrics)[number]["id"] | "tam" | "revenue";

export const services = [
  {
    code: "01 / LOCAL",
    href: "/mock#",
    id: "local",
    title: "Local Business",
    fit: "Clinics, studios and service businesses with local demand.",
    copy: "Strategy & plan, local discovery, CRM journey, reviews — then ads only when the bucket holds water.",
  },
  {
    code: "02 / E-COM",
    href: "/work/youfoodz",
    id: "ecommerce",
    title: "E-Commerce",
    fit: "DTC and subscription brands that need a category sentence.",
    copy: "Offer clarity, creative testing, Meta/Google and retention mechanics. YouFoodz is the aesthetic lead.",
  },
  {
    code: "03 / LAUNCHES",
    href: "/work/juicy",
    id: "launches",
    title: "Launches",
    fit: "Festivals, culture moments and partner launches on a date.",
    copy: "Packaging, demand spike, CRM so the spike becomes a pipeline — not a one-night media buy.",
  },
  {
    code: "04 / CONTINUITY",
    href: "https://portal.growthlabsconsulting.xyz/communities/groups/category-kings/about",
    id: "category-kings",
    title: "Category Kings",
    fit: "Operators who want the system without a full engagement yet.",
    copy: "Community + Category King process. Join from the site CTA under Get a growth strategy.",
  },
] as const;

export const partners = [
  {
    code: "FLAGSHIP PARTNER",
    name: "AI Powered",
    href: "https://www.aipowered.xyz/",
    lane: "AI capability / programmes",
    copy: "The training and systems partner for teams that need people to become AI-powered — not AI-replaced. Same operator network. Different door.",
    proof: "Claude Cohort · founder programmes · organisation accelerators",
  },
  {
    code: "TALENT",
    name: "Jobited",
    href: "https://jobited.com",
    lane: "Engineering hiring",
    copy: "Frontier engineering recruitment with proof-of-work, not keyword matching. Used when a build needs the right technical seat.",
    proof: "Hiring intelligence · prospecting · community-to-hire",
  },
  {
    code: "OPERATING LAYER",
    name: "Corvan AI",
    href: "https://corvanai.com",
    lane: "AI chief of staff",
    copy: "Comms triage, memory and meeting-to-task installed as the internal operating layer once the revenue path is proven.",
    proof: "Unified inbox · knowledge graph · operator leverage",
  },
  {
    code: "DELIVERY BENCH",
    name: "Specialist studios",
    href: "/solutions",
    lane: "Web, ads, content",
    copy: "Conversion websites, paid acquisition, campaign creative and content engines — staffed from partners already used on live client work.",
    proof: "Faustas · Spectre · Fillmore · content bench",
  },
] as const;
