"use client";

import { AnimatedStat } from "./AnimatedStat";

export type Highlight = {
  value: string;
  label: string;
};

export function HighlightBoard({
  items,
  kicker = "RESULTS",
}: {
  items: readonly Highlight[];
  kicker?: string;
}) {
  if (!items.length) return null;

  return (
    <section className="highlight-board" aria-label={kicker}>
      <div className="highlight-board-grid">
        {items.map((item) => (
          <article className="highlight-card" key={`${item.value}-${item.label}`}>
            <AnimatedStat value={item.value} className="highlight-value" />
            <p>{item.label}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
