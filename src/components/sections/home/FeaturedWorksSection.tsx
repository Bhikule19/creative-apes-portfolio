"use client";

import Link from "next/link";
import Image from "next/image";
import Marquee from "@/components/ui/Marquee";
import { projects } from "@/data";

const featuredProjects = projects.filter((p) => p.featured).slice(0, 4);

export default function FeaturedWorksSection() {
  return (
    <section className="py-16 md:py-24 bg-[#e4e4e2] dark:bg-[#0a0a0a]">
      {/* Marquee header */}
      <div className="mb-12 overflow-hidden">
        <Marquee
          text="featured works"
          className="text-5xl md:text-7xl lg:text-8xl font-display font-black text-[#0a0a0a]/8 dark:text-white/5 uppercase tracking-tighter py-2"
          speed={20}
        />
      </div>

      {/* Grid */}
      <div className="px-6 md:px-12 lg:px-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Project cards */}
          {featuredProjects.map((project) => (
            <Link
              key={project.id}
              href={`/work/${project.id}`}
              className="group block rounded-2xl overflow-hidden bg-[#f0f0ee] dark:bg-[#1a1a1a]"
            >
              <div className={`relative w-full aspect-square ${project.bg} overflow-hidden`}>
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </div>
              <div className="p-6">
                <p className="text-xs uppercase tracking-widest text-[#a3a3a3] mb-1">
                  {project.category}
                </p>
                <h3 className="font-display font-bold text-2xl text-[#0a0a0a] dark:text-[#e4e4e2] group-hover:text-[#84eb05] transition-colors duration-300">
                  {project.title}
                </h3>
                <p className="text-sm text-[#525252] dark:text-[#a3a3a3] mt-1">
                  {project.description}
                </p>
              </div>
            </Link>
          ))}

          {/* View All CTA Card */}
          <Link
            href="/work"
            className="group block rounded-2xl bg-[#84eb05] p-8 flex flex-col justify-between min-h-[300px] hover:bg-[#a3ff12] transition-colors duration-300"
          >
            <div className="flex justify-between items-start">
              <span className="text-xs font-mono text-black/60 uppercase tracking-widest">
                Portfolio
              </span>
              <div className="w-10 h-10 rounded-full bg-black flex items-center justify-center group-hover:rotate-45 transition-transform duration-300">
                <span className="material-icons text-[#84eb05] text-base">arrow_forward</span>
              </div>
            </div>

            <div>
              <h3 className="font-display font-black text-4xl md:text-5xl text-[#0a0a0a] leading-none tracking-tighter mb-3">
                View All Projects
              </h3>
              <p className="text-sm text-black/60">
                Explore our full portfolio →
              </p>
            </div>
          </Link>
        </div>
      </div>
    </section>
  );
}
