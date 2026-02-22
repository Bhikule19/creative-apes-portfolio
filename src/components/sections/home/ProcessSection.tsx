"use client";

import Link from "next/link";
import { processSteps } from "@/data";

export default function ProcessSection() {
  return (
    <section className="py-16 md:py-24 px-6 md:px-12 lg:px-16 bg-[#121212] text-[#e4e4e2]">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
        {/* Left Sidebar */}
        <div className="lg:sticky lg:top-24 lg:self-start">
          <div className="flex items-center gap-3 mb-6">
            <span className="font-mono text-xs text-[#525252] uppercase tracking-widest">
              (CAD# — 03)
            </span>
            <span className="w-8 h-px bg-white/20" />
            <span className="font-mono text-xs text-[#525252] uppercase tracking-widest">
              Our Process
            </span>
          </div>

          <h2
            className="font-display font-black text-[#e4e4e2] leading-none tracking-tighter mb-8"
            style={{ fontSize: "clamp(2.5rem, 5vw, 5rem)" }}
          >
            How we bring ideas to life
          </h2>
          <p className="text-sm text-[#a3a3a3] leading-relaxed mb-10 max-w-sm">
            Every project follows a proven framework designed to deliver exceptional results on time and on budget.
          </p>

          <Link
            href="/about"
            className="inline-flex items-center gap-2 px-6 py-3 border border-white/20 rounded-full text-sm font-display font-bold uppercase tracking-widest text-[#e4e4e2] hover:bg-white/10 transition-all duration-300 group"
          >
            About Us
            <span className="material-icons text-sm group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-300">
              arrow_outward
            </span>
          </Link>
        </div>

        {/* Right: Process Steps */}
        <div className="space-y-0">
          {processSteps.map((step, idx) => (
            <div
              key={step.number}
              className="group border-t border-white/10 py-8 hover:bg-white/[0.02] transition-all duration-300 px-2 -mx-2 rounded-lg cursor-default"
            >
              <div className="flex items-start gap-6">
                <span className="font-mono text-xs text-[#525252] mt-1 shrink-0 w-6">
                  {step.number}
                </span>
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="font-display font-bold text-xl md:text-2xl text-[#e4e4e2] group-hover:text-[#84eb05] transition-colors duration-300">
                      {step.title}
                    </h3>
                    <span className="text-xs font-mono text-[#525252] bg-white/5 px-3 py-1 rounded-full">
                      {step.duration}
                    </span>
                  </div>
                  <p className="text-sm text-[#a3a3a3] leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </div>
            </div>
          ))}

          {/* CTA Box */}
          <div className="mt-8 bg-[#84eb05] rounded-2xl p-8 group">
            <div className="flex items-start justify-between mb-6">
              <div>
                <p className="text-xs font-mono text-black/60 uppercase tracking-widest mb-2">
                  Ready to start?
                </p>
                <h3 className="font-display font-black text-2xl md:text-3xl text-[#0a0a0a] leading-tight">
                  Let&apos;s build something great together
                </h3>
              </div>
              <div className="w-12 h-12 rounded-full bg-black flex items-center justify-center shrink-0 group-hover:rotate-12 transition-transform duration-300">
                <span className="material-icons text-[#84eb05] text-base">sentiment_satisfied</span>
              </div>
            </div>
            <Link
              href="/#contact"
              className="inline-flex items-center gap-2 bg-black text-[#e4e4e2] px-6 py-3 rounded-full text-sm font-display font-bold uppercase tracking-wider hover:bg-[#121212] transition-colors duration-300 group/btn"
            >
              Contact Us
              <span className="material-icons text-sm group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform duration-300">
                arrow_outward
              </span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
