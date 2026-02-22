import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Marquee from "@/components/ui/Marquee";
import Image from "next/image";
import Link from "next/link";
import { growwCaseStudy, projects } from "@/data";
import { notFound } from "next/navigation";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return projects.map((p) => ({ slug: p.id }));
}

export default async function CaseStudyPage({ params }: Props) {
  const { slug } = await params;

  // For now, all slugs render the Groww case study as the demo
  const cs = growwCaseStudy;
  const project = projects.find((p) => p.id === slug);
  if (!project) notFound();

  return (
    <main className="bg-[#e4e4e2] dark:bg-[#0a0a0a] min-h-screen">
      <Navbar />

      {/* Full-Screen Hero */}
      <section className="relative h-screen flex flex-col justify-end overflow-hidden">
        <Image
          src={project.image}
          alt={project.title}
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-black/20 to-black/80" />

        <div className="relative z-10 px-6 md:px-12 lg:px-16 pb-16 md:pb-20">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
            {/* Title */}
            <div>
              <p className="font-mono text-xs text-white/60 uppercase tracking-widest mb-4">
                Case Study
              </p>
              <h1
                className="font-display font-black text-white leading-none tracking-tighter"
                style={{ fontSize: "clamp(4rem, 12vw, 12rem)" }}
              >
                {project.title}
              </h1>
              <p className="text-lg md:text-xl text-white/70 mt-4 max-w-lg leading-relaxed">
                {project.description} — reimagined for a new generation
              </p>
            </div>

            {/* Metadata */}
            <div className="flex flex-col gap-4 shrink-0">
              {[
                { label: "Client", value: project.client },
                { label: "Role", value: project.role },
                { label: "Year", value: project.year },
              ].map((meta) => (
                <div key={meta.label} className="text-right">
                  <p className="text-xs font-mono text-white/40 uppercase tracking-widest">
                    {meta.label}
                  </p>
                  <p className="text-sm text-white/90 font-medium mt-0.5">{meta.value}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Scroll indicator */}
          <div className="mt-12 flex items-center gap-3">
            <div className="flex gap-1">
              {[...Array(3)].map((_, i) => (
                <div key={i} className="w-1 h-1 rounded-full bg-white/40 animate-bounce" style={{ animationDelay: `${i * 0.15}s` }} />
              ))}
            </div>
            <span className="text-xs font-mono text-white/40 uppercase tracking-widest">
              Scroll to discover
            </span>
          </div>
        </div>
      </section>

      {/* Marquee */}
      <div className="py-6 overflow-hidden border-y border-black/10 dark:border-white/10 bg-[#f0f0ee] dark:bg-[#0d0d0d]">
        <Marquee
          text={`${project.title} App Redesign`}
          className="text-4xl md:text-6xl font-display font-black text-[#0a0a0a]/10 dark:text-white/5 uppercase tracking-tighter"
          speed={15}
        />
      </div>

      {/* Challenge Section */}
      <section className="py-16 md:py-24 px-6 md:px-12 lg:px-16 bg-[#e4e4e2] dark:bg-[#0a0a0a]">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12">
          <div className="md:col-span-4">
            <div className="w-8 h-0.5 bg-[#84eb05] mb-4" />
            <h2 className="font-display font-black text-4xl md:text-5xl text-[#0a0a0a] dark:text-[#e4e4e2] leading-none tracking-tighter">
              The Challenge
            </h2>
          </div>
          <div className="md:col-span-8">
            <p className="text-xl md:text-2xl text-[#0a0a0a] dark:text-[#e4e4e2] leading-relaxed mb-10">
              {cs.challenge}
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {cs.objectives.map((obj) => (
                <div key={obj.number} className="p-6 rounded-2xl bg-[#f0f0ee] dark:bg-[#1a1a1a] border border-black/5 dark:border-white/5">
                  <span className="font-mono text-xs text-[#84eb05] uppercase tracking-widest">
                    Objective {obj.number}
                  </span>
                  <h3 className="font-display font-bold text-lg text-[#0a0a0a] dark:text-[#e4e4e2] mt-2 mb-2">
                    {obj.title}
                  </h3>
                  <p className="text-sm text-[#525252] dark:text-[#a3a3a3]">{obj.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Full-height image showcase */}
      <section className="px-6 md:px-12 lg:px-16 py-6">
        <div className="relative w-full h-[60vh] md:h-[80vh] rounded-2xl overflow-hidden group">
          <Image
            src={`https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=1600&q=80`}
            alt={`${project.title} UI Overview`}
            fill
            sizes="100vw"
            className="object-cover group-hover:scale-105 transition-transform duration-1000 ease-out"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
          <div className="absolute bottom-6 left-6 bg-black/60 backdrop-blur-md rounded-full px-4 py-2">
            <span className="text-white/90 text-xs font-medium uppercase tracking-widest">
              UI Overview
            </span>
          </div>
        </div>
      </section>

      {/* Solution Section */}
      <section className="py-16 md:py-24 px-6 md:px-12 lg:px-16 bg-[#e4e4e2] dark:bg-[#0a0a0a] border-t border-black/10 dark:border-white/10">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-16">
          {/* Left sticky sidebar */}
          <div className="lg:sticky lg:top-24 lg:self-start">
            <p className="font-mono text-xs text-[#84eb05] uppercase tracking-widest mb-4">
              Our Approach
            </p>
            <h2 className="font-display font-black text-3xl md:text-4xl text-[#0a0a0a] dark:text-[#e4e4e2] leading-tight tracking-tighter mb-8">
              {cs.solution.title}
            </h2>
            <ol className="space-y-3">
              {cs.solution.steps.map((step, i) => (
                <li
                  key={step}
                  className={`flex items-center gap-3 text-sm ${i === 0 ? "text-[#84eb05] font-bold" : "text-[#a3a3a3]"}`}
                >
                  <span className="font-mono text-xs opacity-60">0{i + 1}</span>
                  {step}
                </li>
              ))}
            </ol>
          </div>

          {/* Right content */}
          <div className="lg:col-span-2 space-y-16">
            {/* Palette */}
            <div>
              <h3 className="font-display font-bold text-xl text-[#0a0a0a] dark:text-[#e4e4e2] mb-2">
                Minimalist Palette
              </h3>
              <p className="text-sm text-[#525252] dark:text-[#a3a3a3] mb-6">
                A focused color system built for clarity and trust in financial contexts.
              </p>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                {cs.solution.palette.map((color) => (
                  <div key={color.name} className="group">
                    <div
                      className="w-full aspect-square rounded-xl mb-3 border border-black/5 dark:border-white/5 group-hover:scale-[1.02] transition-transform duration-300"
                      style={{ backgroundColor: color.color }}
                    />
                    <p className="text-xs font-mono text-[#525252] dark:text-[#a3a3a3]">{color.color}</p>
                    <p className="text-xs text-[#0a0a0a] dark:text-[#e4e4e2] font-medium">{color.name}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Typography */}
            <div>
              <h3 className="font-display font-bold text-xl text-[#0a0a0a] dark:text-[#e4e4e2] mb-2">
                Typography Scale
              </h3>
              <p className="text-sm text-[#525252] dark:text-[#a3a3a3] mb-6">
                Designed for readability at every size, from micro labels to hero headlines.
              </p>
              <div className="space-y-4 border-t border-black/10 dark:border-white/10 pt-4">
                {[
                  { size: "96px", weight: "800", label: "Display" },
                  { size: "48px", weight: "700", label: "Heading" },
                  { size: "24px", weight: "600", label: "Subheading" },
                  { size: "16px", weight: "400", label: "Body" },
                  { size: "12px", weight: "400", label: "Caption" },
                ].map((type) => (
                  <div key={type.label} className="flex items-center justify-between border-b border-black/5 dark:border-white/5 pb-3">
                    <span
                      className="font-display font-bold text-[#0a0a0a] dark:text-[#e4e4e2]"
                      style={{ fontSize: type.size, lineHeight: 1, fontWeight: type.weight }}
                    >
                      Aa
                    </span>
                    <div className="text-right">
                      <p className="text-xs font-mono text-[#a3a3a3]">{type.size} / {type.weight}</p>
                      <p className="text-xs text-[#525252] dark:text-[#a3a3a3]">{type.label}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Dashboard Experience */}
            <div>
              <h3 className="font-display font-bold text-xl text-[#0a0a0a] dark:text-[#e4e4e2] mb-2">
                Dashboard Experience
              </h3>
              <p className="text-sm text-[#525252] dark:text-[#a3a3a3] mb-6">
                A reimagined portfolio overview that makes complex data feel simple.
              </p>
              <div className="relative w-full aspect-[16/10] rounded-2xl overflow-hidden group">
                <Image
                  src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1200&q=80"
                  alt="Dashboard experience"
                  fill
                  sizes="(max-width: 1200px) 100vw, 66vw"
                  className="object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
                {/* Glow */}
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                  <div className="w-1/2 h-1/3 bg-[#00d09c]/20 rounded-full blur-3xl" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Image Gallery */}
      <section className="py-6 px-6 md:px-12 lg:px-16 bg-[#e4e4e2] dark:bg-[#0a0a0a]">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Large image */}
          <div className="relative aspect-[4/3] rounded-2xl overflow-hidden group cursor-pointer">
            <Image
              src="https://images.unsplash.com/photo-1607252650355-f7fd0460ccdb?w=800&q=80"
              alt="Project interactions"
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
            />
          </div>

          {/* Stats */}
          <div className="flex flex-col gap-6">
            <div className="relative flex-1 rounded-2xl overflow-hidden bg-[#121212] p-8 flex flex-col justify-between min-h-[200px]">
              <span className="material-icons text-[#84eb05] text-3xl">trending_up</span>
              <div>
                <p className="font-display font-black text-6xl text-[#84eb05] leading-none">
                  {cs.stats.metric}
                </p>
                <p className="text-lg text-[#e4e4e2] font-bold mt-1">{cs.stats.label}</p>
                <p className="text-sm text-[#a3a3a3] mt-1">{cs.stats.description}</p>
              </div>
            </div>

            <div className="relative aspect-square rounded-2xl overflow-hidden group cursor-pointer">
              <Image
                src="https://images.unsplash.com/photo-1563986768494-4dee2763ff3f?w=600&q=80"
                alt="Mobile screens"
                fill
                sizes="50vw"
                className="object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Testimonial */}
      <section className="py-16 md:py-24 px-6 md:px-12 lg:px-16 bg-[#f0f0ee] dark:bg-[#0d0d0d]">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 border border-black/10 dark:border-white/10 rounded-full text-xs font-mono text-[#a3a3a3] uppercase tracking-widest mb-8">
            Testimonial
          </div>
          <blockquote className="font-display font-bold text-2xl md:text-3xl lg:text-4xl text-[#0a0a0a] dark:text-[#e4e4e2] leading-tight tracking-tight mb-8">
            &ldquo;{cs.testimonial.quote}&rdquo;
          </blockquote>
          <div className="flex items-center justify-center gap-4">
            <div className="w-12 h-12 rounded-full overflow-hidden">
              <Image
                src={cs.testimonial.avatar}
                alt={cs.testimonial.author}
                width={48}
                height={48}
                className="object-cover w-full h-full"
              />
            </div>
            <div className="text-left">
              <p className="font-display font-bold text-sm text-[#0a0a0a] dark:text-[#e4e4e2]">
                {cs.testimonial.author}
              </p>
              <p className="text-xs text-[#a3a3a3]">{cs.testimonial.title}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Next Case Study CTA */}
      <section className="relative overflow-hidden">
        <Link
          href={`/work/${cs.nextProject.slug}`}
          className="group block bg-[#84eb05] px-6 md:px-12 lg:px-16 py-16 md:py-24 hover:bg-[#a3ff12] transition-colors duration-500"
        >
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-8">
            <div>
              <p className="font-mono text-xs text-black/60 uppercase tracking-widest mb-3">
                Next Case Study
              </p>
              <h2
                className="font-display font-black text-[#0a0a0a] leading-none tracking-tighter"
                style={{ fontSize: "clamp(3rem, 8vw, 8rem)" }}
              >
                {cs.nextProject.title}
              </h2>
            </div>
            <div className="w-16 h-16 md:w-24 md:h-24 rounded-full border-2 border-black/20 flex items-center justify-center group-hover:rotate-45 transition-transform duration-500 shrink-0">
              <span className="material-icons text-2xl md:text-3xl text-black">arrow_forward</span>
            </div>
          </div>
        </Link>
      </section>

      <Footer />
    </main>
  );
}
