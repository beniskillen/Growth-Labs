export const COMMUNITY_URL =
  "https://portal.growthlabsconsulting.xyz/communities/groups/category-kings/about";

const benefits = [
  {
    label: "Group call",
    title: "Weekly mastermind",
    body: "Bring the growth problem you're stuck on. Work through it with senior growth advisors and other business owners.",
  },
  {
    label: "Training",
    title: "Growth Labs playbooks",
    body: "Start with the quick start growth playbook, then follow the playbooks for Meta ads, Google Ads and marketing funnels.",
  },
  {
    label: "Automation",
    title: "An AI roadmap for your business",
    body: "Get a plan for bringing AI into your business, backed by tested AI workflows.",
  },
  {
    label: "Support",
    title: "Answers within 7 days",
    body: "When a question about your business comes up between calls, you have somewhere to ask it.",
  },
] as const;

export function CommunityLink() {
  return (
    <a className="g-community-link" href={COMMUNITY_URL} target="_blank" rel="noreferrer">
      Not ready to speak to someone? Join the free community
    </a>
  );
}

export function CommunityNavLink() {
  return (
    <a className="g-community-nav" href={COMMUNITY_URL} target="_blank" rel="noreferrer">
      Free Community
    </a>
  );
}

export function CommunitySection() {
  return (
    <section className="g-block" id="community" aria-labelledby="community-heading">
      <div className="g-wrap">
        <header className="g-center">
          <p className="g-kicker g-kicker-center">
            <span>Category Kings community</span>
          </p>
          <h2 id="community-heading">
            DIY your growth alongside <em>other business owners.</em>
          </h2>
          <p className="g-lede">
            Category Kings is a private group for small business owners who
            want consistent growth and are done guessing what to focus on.
            Inside, you get the Growth Labs systems to run in your own
            business.
          </p>
        </header>

        <div className="g-community">
          <ul className="g-community-list">
            {benefits.map((item) => (
              <li key={item.title}>
                <span>{item.label}</span>
                <h3>{item.title}</h3>
                <p>{item.body}</p>
              </li>
            ))}
          </ul>

          <aside className="g-community-card" aria-label="Join Category Kings">
            <p className="g-community-tags">
              <span className="status-dot" />
              Private group · Free
            </p>
            <h3>Category Kings</h3>
            <p>Run by Ben Killen, founder of Growth Labs.</p>
            <dl>
              <div>
                <dt>Mastermind</dt>
                <dd>Weekly</dd>
              </div>
              <div>
                <dt>Cost</dt>
                <dd>Free for the first 50 founding members, while they stay a member</dd>
              </div>
              <div>
                <dt>Joining</dt>
                <dd>By application. We review every request.</dd>
              </div>
            </dl>
            <a className="button" href={COMMUNITY_URL} target="_blank" rel="noreferrer">
              <span>Apply for a founding spot</span>
            </a>
          </aside>
        </div>

        <div className="g-copy">
          <p>
            <strong>Something to try today:</strong> follow your last five
            enquiries from first contact to sale. Find the step where most of
            them stopped. Fix that one step before you spend more on getting
            enquiries.
          </p>
        </div>
      </div>
    </section>
  );
}
