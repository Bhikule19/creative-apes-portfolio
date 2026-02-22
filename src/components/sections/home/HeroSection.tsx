"use client";

import Image from "next/image";
import Link from "next/link";
import Marquee from "@/components/ui/Marquee";

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex flex-col justify-end pb-8 pt-20 md:pt-0 px-6 md:px-12 lg:px-16 overflow-hidden bg-[#e4e4e2] dark:bg-[#0a0a0a]">
      {/* Background Marquee text */}
      <div className="absolute top-1/2 -translate-y-1/2 left-0 right-0 opacity-[0.06] dark:opacity-[0.04] pointer-events-none select-none">
        <div className="font-display font-black text-[#0a0a0a] dark:text-white whitespace-nowrap overflow-hidden" style={{ fontSize: "14vw", lineHeight: 1 }}>
          DESIGN DEVELOP DELIVER DESIGN DEVELOP DELIVER
        </div>
      </div>

      {/* Top tagline */}
      <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-8 relative z-10">
        <div className="flex items-center gap-3">
          <span className="font-mono text-xs text-[#525252] dark:text-[#a3a3a3] uppercase tracking-widest">
            (CAD# — 01)
          </span>
          <span className="w-8 h-px bg-[#0a0a0a]/30 dark:bg-white/30" />
          <span className="font-mono text-xs text-[#525252] dark:text-[#a3a3a3] uppercase tracking-widest">
            Digital Agency
          </span>
        </div>

        <p className="max-w-md text-sm md:text-base text-[#525252] dark:text-[#a3a3a3] leading-relaxed md:text-right">
          We design digital experiences that captivate, convert, and create lasting impressions. Bold ideas executed with precision.
        </p>
      </div>

      {/* Hero Image */}
      <div className="relative group rounded-2xl overflow-hidden cursor-pointer">
        <div className="relative w-full aspect-[4/3] md:aspect-video lg:aspect-[21/9] bg-[#1a1a1a]">
          <Image
            src="https://images.unsplash.com/photo-1558655146-9f40138edfeb?w=1600&q=80"
            alt="Creative Studio — We Design"
            fill
            priority
            sizes="100vw"
            className="object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
          />
          {/* Dark gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-r from-black/40 via-transparent to-transparent" />

          {/* "We DESIGN" overlay */}
          <div className="absolute inset-0 flex items-end md:items-center pb-8 md:pb-0 px-8 md:px-12">
            <h1
              className="font-display font-black text-white leading-none tracking-tighter drop-shadow-2xl"
              style={{ fontSize: "clamp(3rem, 10vw, 9rem)" }}
            >
              We{" "}
              <span className="text-[#84eb05]">DESIGN</span>
            </h1>
          </div>

          {/* Volume badge */}
          <div className="absolute bottom-4 right-4 bg-black/50 backdrop-blur-md rounded-full px-4 py-2 flex items-center gap-2">
            <span className="material-icons-outlined text-white text-sm">volume_up</span>
            <span className="text-white/80 text-xs font-medium">Studio Reel</span>
          </div>
        </div>
      </div>

      {/* Bottom info */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mt-6 relative z-10">
        <div className="flex items-center gap-4">
          <span className="inline-block w-2 h-2 rounded-full bg-[#84eb05] animate-pulse" />
          <span className="text-xs text-[#525252] dark:text-[#a3a3a3] uppercase tracking-widest">
            Available for new projects
          </span>
        </div>
        <Link
          href="/work"
          className="inline-flex items-center gap-2 text-sm font-display font-bold text-[#0a0a0a] dark:text-[#e4e4e2] hover:text-[#84eb05] dark:hover:text-[#84eb05] transition-colors duration-300 uppercase tracking-wider group"
        >
          View Work
          <span className="material-icons text-sm group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform duration-300">
            arrow_outward
          </span>
        </Link>
      </div>

      {/* Marquee Services text */}
      <div className="mt-10 relative z-10">
        <Marquee
          text="services"
          className="text-6xl md:text-8xl font-display font-black text-[#0a0a0a]/5 dark:text-white/5 uppercase tracking-tighter"
          speed={30}
        />
      </div>
    </section>
  );
}
