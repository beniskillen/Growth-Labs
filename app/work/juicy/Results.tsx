"use client";

import { useEffect, useRef, useState } from "react";

const RESULTS = [
  {
    end: 30000000,
    prefix: "$",
    suffix: "+",
    label: "In tickets sold across the run.",
  },
  {
    end: 7000000,
    prefix: "$",
    label: "Revenue in the first 4 hours of ticket sales.",
  },
  {
    end: 1000,
    prefix: "",
    suffix: "+",
    label: "Influencers engaged over 2 years and 16 cities in ANZ.",
  },
  {
    end: 44000,
    prefix: "",
    label: "Tickets in the spike.",
  },
] as const;

function format(value: number, prefix: string, suffix = "") {
  return `${prefix}${value.toLocaleString("en-AU")}${suffix}`;
}

export function JuicyResults({ name = "Juicy Fest" }: { name?: string }) {
  const ref = useRef<HTMLElement>(null);
  const [live, setLive] = useState(false);
  const [values, setValues] = useState<number[]>(() => RESULTS.map(() => 0));

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      setLive(true);
      setValues(RESULTS.map((item) => item.end));
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        observer.disconnect();
        setLive(true);
        const start = performance.now();
        const duration = 1600;
        const tick = (now: number) => {
          const progress = Math.min(1, (now - start) / duration);
          const eased = 1 - Math.pow(1 - progress, 3);
          setValues(RESULTS.map((item) => Math.round(item.end * eased)));
          if (progress < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
      },
      { threshold: 0.45 },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={ref}
      className={live ? "juicy-results is-live" : "juicy-results"}
      aria-label={`${name} results`}
    >
      {RESULTS.map((item, index) => (
        <article key={item.label} style={{ transitionDelay: `${index * 140}ms` }}>
          <strong>
            {format(values[index] ?? 0, item.prefix, "suffix" in item ? item.suffix : "")}
          </strong>
          <span>{item.label}</span>
        </article>
      ))}
    </section>
  );
}
