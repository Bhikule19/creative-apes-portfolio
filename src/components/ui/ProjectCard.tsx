"use client";

import Link from "next/link";
import Image from "next/image";
import { clsx } from "clsx";

interface ProjectCardProps {
  id: string;
  title: string;
  category: string;
  description: string;
  bg: string;
  image: string;
  span?: string;
  aspect?: string;
  className?: string;
}

export default function ProjectCard({
  id,
  title,
  category,
  description,
  bg,
  image,
  span = "col-span-1",
  aspect = "aspect-square",
  className,
}: ProjectCardProps) {
  return (
    <Link
      href={`/work/${id}`}
      className={clsx(
        "group relative rounded-2xl overflow-hidden cursor-pointer",
        span,
        className
      )}
    >
      {/* Image Container */}
      <div
        className={clsx(
          "relative w-full overflow-hidden rounded-2xl",
          aspect,
          bg
        )}
      >
        <Image
          src={image}
          alt={title}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
        />
        {/* Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

        {/* Arrow icon on hover */}
        <div className="absolute top-4 right-4 w-10 h-10 rounded-full bg-[#84eb05] flex items-center justify-center opacity-0 group-hover:opacity-100 scale-50 group-hover:scale-100 transition-all duration-300">
          <span className="material-icons text-black text-base">arrow_outward</span>
        </div>
      </div>

      {/* Card Info */}
      <div className="pt-4 pb-2">
        <div className="flex items-start justify-between gap-2">
          <div>
            <h3 className="font-display font-bold text-xl md:text-2xl text-[#0a0a0a] dark:text-[#e4e4e2] leading-tight group-hover:text-[#84eb05] transition-colors duration-300">
              {title}
            </h3>
            <p className="text-xs uppercase tracking-wider text-[#a3a3a3] mt-1">
              {category} — {description}
            </p>
          </div>
          <span className="material-icons text-[#a3a3a3] text-lg mt-1 group-hover:text-[#84eb05] group-hover:translate-x-1 group-hover:-translate-y-1 transition-all duration-300">
            arrow_outward
          </span>
        </div>
      </div>
    </Link>
  );
}
