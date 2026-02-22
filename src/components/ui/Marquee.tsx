"use client";

import { clsx } from "clsx";

interface MarqueeProps {
  text: string;
  reverse?: boolean;
  className?: string;
  speed?: number;
}

export default function Marquee({ text, reverse = false, className, speed = 25 }: MarqueeProps) {
  const items = Array(8).fill(text);

  return (
    <div className={clsx("marquee-wrapper", className)}>
      <div
        className={reverse ? "marquee-content-reverse" : "marquee-content"}
        style={{ animationDuration: `${speed}s` }}
      >
        {items.map((item, i) => (
          <span key={i} className="inline-flex items-center">
            {item}
            <span className="mx-4 md:mx-8 opacity-40">©</span>
          </span>
        ))}
        {/* Duplicate for seamless loop */}
        {items.map((item, i) => (
          <span key={`dup-${i}`} className="inline-flex items-center">
            {item}
            <span className="mx-4 md:mx-8 opacity-40">©</span>
          </span>
        ))}
      </div>
    </div>
  );
}
