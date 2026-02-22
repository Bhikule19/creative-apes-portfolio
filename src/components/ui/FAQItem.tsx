"use client";

import { useState } from "react";
import { clsx } from "clsx";

interface FAQItemProps {
  question: string;
  answer: string;
  index?: number;
}

export default function FAQItem({ question, answer, index }: FAQItemProps) {
  const [open, setOpen] = useState(false);

  return (
    <div className={clsx("border-b border-black/10 dark:border-white/10 py-6 cursor-pointer group")} onClick={() => setOpen(!open)}>
      <div className="flex items-center justify-between gap-4">
        <div className="flex items-start gap-4">
          {index !== undefined && (
            <span className="font-mono text-xs text-[#a3a3a3] mt-0.5 shrink-0">
              {String(index + 1).padStart(2, "0")}
            </span>
          )}
          <h4 className="font-display font-semibold text-base md:text-lg text-[#0a0a0a] dark:text-[#e4e4e2] group-hover:text-[#84eb05] transition-colors duration-300 leading-snug">
            {question}
          </h4>
        </div>
        <span
          className={clsx(
            "material-icons shrink-0 text-[#a3a3a3] transition-transform duration-300",
            open ? "rotate-180" : ""
          )}
        >
          expand_more
        </span>
      </div>

      <div
        className={clsx(
          "overflow-hidden transition-all duration-400 ease-in-out",
          open ? "max-h-96 opacity-100 mt-4" : "max-h-0 opacity-0"
        )}
      >
        <p className="text-sm text-[#525252] dark:text-[#a3a3a3] leading-relaxed pl-8">
          {answer}
        </p>
      </div>
    </div>
  );
}
