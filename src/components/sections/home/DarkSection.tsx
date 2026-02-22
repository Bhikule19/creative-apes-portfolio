"use client";

import Image from "next/image";

export default function DarkSection() {
  return (
    <section className="py-24 md:py-32 px-6 md:px-12 lg:px-16 bg-[#121212] text-[#e4e4e2] overflow-hidden">
      <div className="max-w-7xl mx-auto">
        {/* Heading */}
        <div className="mb-16 md:mb-20">
          <h2
            className="font-display font-black text-[#e4e4e2] leading-none tracking-tighter"
            style={{ fontSize: "clamp(2.5rem, 7vw, 7rem)" }}
          >
            We create websites
            <br />
            <span className="text-[#84eb05]">people can&apos;t stop</span>
            <br />
            scrolling through.
          </h2>
        </div>

        {/* Floating Image */}
        <div className="relative flex justify-center">
          {/* Background decorative cards */}
          <div
            className="absolute w-[80%] md:w-[65%] h-full bg-[#1a1a1a] rounded-2xl"
            style={{ transform: "rotate(3deg) translateY(8px)" }}
          />
          <div
            className="absolute w-[80%] md:w-[65%] h-full bg-[#222] rounded-2xl"
            style={{ transform: "rotate(1.5deg) translateY(4px)" }}
          />

          {/* Main image */}
          <div
            className="relative w-full md:w-[65%] group cursor-pointer"
            style={{ transform: "rotate(-1deg)" }}
          >
            <div className="relative aspect-[16/10] rounded-2xl overflow-hidden">
              <Image
                src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1200&q=80"
                alt="Creative work showcase"
                fill
                sizes="(max-width: 768px) 100vw, 65vw"
                className="object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />

              {/* Label */}
              <div className="absolute bottom-4 left-4 bg-black/60 backdrop-blur-md rounded-full px-4 py-2 flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#84eb05] animate-pulse" />
                <span className="text-white/90 text-xs font-medium uppercase tracking-widest">
                  Featured Work
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Stats row */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-20 border-t border-white/10 pt-12">
          {[
            { value: "50+", label: "Projects Delivered" },
            { value: "30+", label: "Happy Clients" },
            { value: "4+", label: "Years Experience" },
            { value: "12", label: "Industry Awards" },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <p className="font-display font-black text-4xl md:text-5xl text-[#84eb05] leading-none">
                {stat.value}
              </p>
              <p className="text-xs text-[#a3a3a3] uppercase tracking-widest mt-2">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
