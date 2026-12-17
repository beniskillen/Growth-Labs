"use client";

import { useEffect, useRef, useState } from "react";

type Parsed = {
  prefix: string;
  value: number;
  decimals: number;
  suffix: string;
};

function parseStat(raw: string): Parsed | null {
  const match = raw
    .trim()
    .match(/^([^0-9+-]*)([+-]?\d+(?:,\d{3})*(?:\.\d+)?)(.*)$/);
  if (!match) return null;
  const numeric = match[2].replace(/,/g, "");
  const value = Number(numeric);
  if (!Number.isFinite(value)) return null;
  const suffix = match[3];
  const unitOk =
    /^(?:M\+?|k|K|%|x|X|hrs?|hr)$/i.test(suffix.trim()) || suffix.trim().length <= 3;
  // Only count pure stats ($7M, 44k, 2.2 hrs). Sentences stay static.
  if (!unitOk) return null;
  const decimals = numeric.includes(".") ? (numeric.split(".")[1]?.length ?? 0) : 0;
  return {
    prefix: match[1],
    value,
    decimals,
    suffix,
  };
}

function formatValue(value: number, decimals: number) {
  if (decimals > 0) return value.toFixed(decimals);
  return Math.round(value).toLocaleString("en-AU");
}

export function AnimatedStat({
  value,
  className,
  flash = true,
}: {
  value: string;
  className?: string;
  flash?: boolean;
}) {
  const parsed = parseStat(value);
  const ref = useRef<HTMLSpanElement>(null);
  const [display, setDisplay] = useState(() =>
    parsed ? formatValue(0, parsed.decimals) : value,
  );
  const [lit, setLit] = useState(false);

  useEffect(() => {
    const current = parseStat(value);
    if (!current || !ref.current) {
      setDisplay(value);
      return;
    }

    setDisplay(formatValue(0, current.decimals));
    let frame = 0;
    let start: number | null = null;
    let running = false;
    const duration = 1400;
    const node = ref.current;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting || running) return;
        running = true;
        observer.disconnect();

        const tick = (now: number) => {
          if (start === null) start = now;
          const progress = Math.min(1, (now - start) / duration);
          const eased = 1 - Math.pow(1 - progress, 3);
          setDisplay(formatValue(current.value * eased, current.decimals));
          if (progress < 1) {
            frame = requestAnimationFrame(tick);
            return;
          }
          setDisplay(formatValue(current.value, current.decimals));
          if (flash) {
            setLit(true);
            window.setTimeout(() => setLit(false), 520);
          }
        };

        frame = requestAnimationFrame(tick);
      },
      { threshold: 0.4 },
    );

    observer.observe(node);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [value, flash]);

  if (!parsed) {
    return <span className={className}>{value}</span>;
  }

  return (
    <span
      ref={ref}
      className={`stat-flash${lit ? " is-lit" : ""} ${className ?? ""}`.trim()}
    >
      {parsed.prefix}
      {display}
      {parsed.suffix}
    </span>
  );
}
