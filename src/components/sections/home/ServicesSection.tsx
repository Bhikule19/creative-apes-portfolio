"use client";

import Link from "next/link";
import { services } from "@/data";

export default function ServicesSection() {
  return (
    <section className="py-16 md:py-24 px-6 md:px-12 lg:px-16 bg-[#e4e4e2] dark:bg-[#0a0a0a]">
      {/* Section header */}
      <div className="flex items-center justify-between mb-12 border-t border-black/10 dark:border-white/10 pt-6">
        <div className="flex items-center gap-3">
          <span className="font-mono text-xs text-[#525252] dark:text-[#a3a3a3] uppercase tracking-widest">
            (CAD# — 02)
          </span>
          <span className="w-8 h-px bg-[#0a0a0a]/30 dark:bg-white/30" />
          <span className="font-mono text-xs text-[#525252] dark:text-[#a3a3a3] uppercase tracking-widest">
            Digital Execution
          </span>
        </div>
        <Link
          href="/services"
          className="hidden md:inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#0a0a0a] dark:text-[#e4e4e2] hover:text-[#84eb05] dark:hover:text-[#84eb05] transition-colors duration-300 group"
        >
          All Services
          <span className="material-icons text-sm group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-300">
            arrow_outward
          </span>
        </Link>
      </div>

      {/* Services Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-0">
        {services.slice(0, 3).map((service, idx) => (
          <div
            key={service.id}
            className="group border-t border-black/10 dark:border-white/10 md:border-l first:border-l-0 py-8 px-6 md:px-8 hover:bg-black/[0.03] dark:hover:bg-white/[0.03] transition-all duration-300 cursor-default"
          >
            {/* Number + Icon */}
            <div className="flex items-center justify-between mb-6">
              <span className="font-mono text-xs text-[#a3a3a3] uppercase tracking-widest">
                {service.id}
              </span>
              <div className="w-10 h-10 rounded-full border border-[#84eb05]/30 flex items-center justify-center group-hover:bg-[#84eb05] group-hover:border-[#84eb05] transition-all duration-300">
                <span className="material-icons-outlined text-base text-[#84eb05] group-hover:text-black transition-colors duration-300">
                  {service.icon}
                </span>
              </div>
            </div>

            {/* Title */}
            <h3 className="font-display font-bold text-2xl md:text-3xl text-[#0a0a0a] dark:text-[#e4e4e2] leading-tight mb-4 group-hover:pl-2 transition-all duration-300">
              {service.title}
            </h3>

            {/* Bullet list */}
            <ul className="space-y-2">
              {service.bullets.map((bullet) => (
                <li key={bullet} className="flex items-center gap-2 text-sm text-[#525252] dark:text-[#a3a3a3]">
                  <span className="w-1 h-1 rounded-full bg-[#84eb05] shrink-0" />
                  {bullet}
                </li>
              ))}
            </ul>

            {/* Duration */}
            <div className="flex items-center gap-2 mt-6">
              <span className="material-icons-outlined text-sm text-[#a3a3a3]">schedule</span>
              <span className="text-xs text-[#a3a3a3] font-mono">{service.duration}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
