"use client";

import { useState } from "react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Marquee from "@/components/ui/Marquee";
import Image from "next/image";
import Link from "next/link";
import { projects } from "@/data";
import { clsx } from "clsx";

const categories = ["All", "Brand Identity", "UI/UX", "Motion", "Web"];

export default function WorkPage() {
  const [activeFilter, setActiveFilter] = useState("All");

  const filteredProjects =
    activeFilter === "All"
      ? projects
      : projects.filter((p) => p.tags.includes(activeFilter));

  return (
    <main className="bg-[#e4e4e2] dark:bg-[#0a0a0a] min-h-screen">
      <Navbar />

      {/* Header */}
      <section className="pt-32 pb-12 px-6 md:px-12 lg:px-16 border-b border-black/10 dark:border-white/10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
          <div>
            <h1 className="font-display font-black leading-none tracking-tighter text-[#0a0a0a] dark:text-[#e4e4e2]"
              style={{ fontSize: "clamp(3rem, 10vw, 9rem)" }}>
              WORK{" "}
              <span className="text-[#a3a3a3] dark:text-[#333]">FOLIO</span>
            </h1>
            <p className="text-sm text-[#525252] dark:text-[#a3a3a3] mt-4 max-w-lg leading-relaxed">
              A curated selection of projects spanning brand identity, digital experiences, motion, and web — each crafted with intent and purpose.
            </p>
          </div>

          {/* Filter Buttons */}
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveFilter(cat)}
                className={clsx(
                  "px-5 py-2 rounded-full text-xs font-display font-bold uppercase tracking-widest border transition-all duration-300",
                  activeFilter === cat
                    ? "bg-[#0a0a0a] text-[#e4e4e2] border-[#0a0a0a] dark:bg-[#e4e4e2] dark:text-[#0a0a0a] dark:border-[#e4e4e2]"
                    : "bg-transparent text-[#0a0a0a] dark:text-[#e4e4e2] border-[#0a0a0a]/20 dark:border-white/20 hover:border-[#84eb05] hover:text-[#84eb05]"
                )}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Marquee */}
      <div className="py-6 overflow-hidden">
        <Marquee
          text="featured works"
          className="text-5xl md:text-7xl font-display font-black text-[#0a0a0a]/5 dark:text-white/5 uppercase tracking-tighter"
          speed={20}
        />
      </div>

      {/* Projects Grid */}
      <section className="px-6 md:px-12 lg:px-16 pb-24">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((project, idx) => (
            <Link
              key={project.id}
              href={`/work/${project.id}`}
              className={clsx(
                "group block rounded-2xl overflow-hidden",
                project.span === "col-span-2" ? "md:col-span-2" : ""
              )}
            >
              <div
                className={clsx(
                  "relative w-full overflow-hidden rounded-2xl",
                  project.bg,
                  project.span === "col-span-2" ? "aspect-video" : "aspect-square"
                )}
              >
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  className="object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                />
                {/* Category badge */}
                <div className="absolute top-4 left-4 bg-black/60 backdrop-blur-md rounded-full px-3 py-1">
                  <span className="text-white/90 text-xs font-medium uppercase tracking-widest">
                    {project.category}
                  </span>
                </div>

                {/* Hover overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                {/* Arrow */}
                <div className="absolute bottom-4 right-4 w-10 h-10 rounded-full bg-[#84eb05] flex items-center justify-center opacity-0 group-hover:opacity-100 scale-75 group-hover:scale-100 transition-all duration-300">
                  <span className="material-icons text-black text-base">arrow_outward</span>
                </div>
              </div>

              <div className="pt-4 pb-2">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h3 className="font-display font-bold text-xl md:text-2xl text-[#0a0a0a] dark:text-[#e4e4e2] group-hover:text-[#84eb05] transition-colors duration-300">
                      {project.title}
                    </h3>
                    <p className="text-xs uppercase tracking-wider text-[#a3a3a3] mt-1">
                      {project.description}
                    </p>
                  </div>
                  <span className="material-icons text-[#a3a3a3] text-lg mt-0.5 group-hover:text-[#84eb05] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-300">
                    arrow_outward
                  </span>
                </div>
              </div>
            </Link>
          ))}

          {/* CTA Card */}
          <div className="group rounded-2xl bg-[#84eb05] p-8 flex flex-col justify-between min-h-[280px] hover:bg-[#a3ff12] transition-colors duration-300 cursor-pointer">
            <div className="flex justify-between items-start">
              <span className="text-xs font-mono text-black/60 uppercase tracking-widest">
                Start a project
              </span>
              <div className="w-10 h-10 rounded-full bg-black flex items-center justify-center group-hover:rotate-45 transition-transform duration-300">
                <span className="material-icons text-[#84eb05] text-base">arrow_forward</span>
              </div>
            </div>

            <div>
              <h3 className="font-display font-black text-3xl md:text-4xl text-[#0a0a0a] leading-tight tracking-tighter mb-2">
                Have a project in mind?
              </h3>
              <p className="text-sm text-black/60">Let&apos;s make it happen</p>
            </div>
          </div>
        </div>

        {/* Load More */}
        <div className="flex justify-center mt-12">
          <button className="px-8 py-3 border border-[#0a0a0a]/20 dark:border-white/20 rounded-full text-sm font-display font-bold uppercase tracking-widest text-[#0a0a0a] dark:text-[#e4e4e2] hover:bg-[#84eb05] hover:text-black hover:border-[#84eb05] transition-all duration-300">
            Load More
          </button>
        </div>
      </section>

      {/* Services strip */}
      <section className="py-16 px-6 md:px-12 lg:px-16 border-t border-black/10 dark:border-white/10 bg-[#f0f0ee] dark:bg-[#0d0d0d]">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          <div>
            <h2 className="font-display font-black text-3xl md:text-4xl lg:text-5xl text-[#0a0a0a] dark:text-[#e4e4e2] leading-tight tracking-tighter">
              We create what people can&apos;t stop{" "}
              <span className="text-[#84eb05]">scrolling through</span>
            </h2>
          </div>
          <div className="space-y-0">
            {["Brand Identity", "UI/UX Design", "Motion & Video", "Web Development"].map((svc, i) => (
              <div key={svc} className="group flex items-center justify-between border-b border-black/10 dark:border-white/10 py-5 cursor-default">
                <div className="flex items-center gap-4">
                  <span className="font-mono text-xs text-[#a3a3a3]">0{i + 1}</span>
                  <span className="font-display font-bold text-lg text-[#0a0a0a] dark:text-[#e4e4e2] group-hover:text-[#84eb05] transition-colors duration-300 group-hover:pl-2 transition-all">
                    {svc}
                  </span>
                </div>
                <span className="material-icons text-[#a3a3a3] text-base group-hover:text-[#84eb05] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-300">
                  arrow_outward
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
