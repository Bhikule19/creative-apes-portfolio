"use client";

import FAQItem from "@/components/ui/FAQItem";
import { faqs } from "@/data";

export default function FAQSection() {
  return (
    <section className="py-16 md:py-24 px-6 md:px-12 lg:px-16 bg-[#e4e4e2] dark:bg-[#0a0a0a]">
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 lg:gap-16">
        {/* Left sidebar */}
        <div className="lg:col-span-2 lg:sticky lg:top-24 lg:self-start">
          <div className="flex items-center gap-3 mb-6">
            <span className="font-mono text-xs text-[#525252] dark:text-[#a3a3a3] uppercase tracking-widest">
              (CAD# — 04)
            </span>
            <span className="w-8 h-px bg-[#0a0a0a]/30 dark:bg-white/30" />
            <span className="font-mono text-xs text-[#525252] dark:text-[#a3a3a3] uppercase tracking-widest">
              Common Questions
            </span>
          </div>

          <div className="relative">
            <h2 className="font-display font-black leading-none tracking-tighter text-[#0a0a0a] dark:text-[#e4e4e2]"
              style={{ fontSize: "clamp(4rem, 10vw, 9rem)" }}>
              FAQ.
            </h2>
            <p className="text-sm text-[#525252] dark:text-[#a3a3a3] mt-4 leading-relaxed max-w-xs">
              Got questions? We&apos;ve got answers. If you don&apos;t find what you&apos;re looking for, just reach out.
            </p>
          </div>
        </div>

        {/* Right: FAQ Items */}
        <div className="lg:col-span-3">
          {faqs.map((faq, idx) => (
            <FAQItem
              key={idx}
              question={faq.question}
              answer={faq.answer}
              index={idx}
            />
          ))}

          <div className="mt-10 p-6 rounded-2xl bg-[#0a0a0a] dark:bg-[#1a1a1a]">
            <p className="text-sm text-[#a3a3a3] mb-4">
              Still have questions? Let&apos;s talk directly.
            </p>
            <a
              href="mailto:hello@creativeapes.studio"
              className="inline-flex items-center gap-2 text-[#84eb05] font-display font-bold text-sm uppercase tracking-wider hover:underline group"
            >
              hello@creativeapes.studio
              <span className="material-icons text-sm group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-300">
                arrow_outward
              </span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
