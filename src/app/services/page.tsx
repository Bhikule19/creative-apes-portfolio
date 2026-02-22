import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Marquee from "@/components/ui/Marquee";
import FAQSection from "@/components/sections/home/FAQSection";
import Image from "next/image";
import Link from "next/link";
import { services, projects } from "@/data";

export const metadata = {
  title: "Services — Creative Apes",
  description: "Brand design, UI/UX, motion graphics, and web development services.",
};

export default function ServicesPage() {
  const featuredProjects = projects.filter((p) => p.featured).slice(0, 2);

  return (
    <main className="bg-[#e4e4e2] dark:bg-[#0a0a0a] min-h-screen">
      <Navbar />

      {/* Intro Section */}
      <section className="pt-32 pb-16 px-6 md:px-12 lg:px-16">
        <div className="flex flex-col md:flex-row md:justify-end">
          <div className="md:w-1/2">
            <p className="font-mono text-xs text-[#525252] dark:text-[#a3a3a3] uppercase tracking-widest mb-6">
              What we do
            </p>
            <p className="text-xl md:text-2xl text-[#0a0a0a] dark:text-[#e4e4e2] leading-relaxed">
              We partner with ambitious brands to craft bold digital experiences — from visual identity to interactive products that demand attention.
            </p>
          </div>
        </div>
      </section>

      {/* Services Marquee header */}
      <div className="py-4 overflow-hidden border-y border-black/10 dark:border-white/10">
        <Marquee
          text="services"
          className="text-5xl md:text-7xl font-display font-black text-[#0a0a0a] dark:text-[#e4e4e2] uppercase tracking-tighter opacity-10 dark:opacity-10"
          speed={20}
        />
      </div>

      {/* Hero Image */}
      <section className="px-6 md:px-12 lg:px-16 py-12">
        <div className="relative w-full aspect-[16/7] rounded-2xl overflow-hidden group cursor-pointer">
          <Image
            src="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1600&q=80"
            alt="Creative Apes Services"
            fill
            priority
            sizes="100vw"
            className="object-cover group-hover:scale-105 transition-transform duration-700"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-black/60" />

          <div className="absolute inset-0 flex items-end p-8 md:p-12">
            <h2
              className="font-display font-black text-white drop-shadow-2xl leading-none tracking-tighter"
              style={{ fontSize: "clamp(3rem, 9vw, 9rem)" }}
            >
              We{" "}
              <span className="text-[#84eb05]">DESIGN</span>
            </h2>
          </div>

          <div className="absolute bottom-4 right-4 bg-black/50 backdrop-blur-md rounded-full px-4 py-2 flex items-center gap-2">
            <span className="material-icons-outlined text-white text-sm">volume_up</span>
            <span className="text-white/80 text-xs font-medium">Studio Reel</span>
          </div>
        </div>
      </section>

      {/* Services List */}
      <section className="px-6 md:px-12 lg:px-16 pb-16">
        <div className="border-t border-black/10 dark:border-white/10">
          {services.map((service, idx) => (
            <div
              key={service.id}
              className="group border-b border-black/10 dark:border-white/10 py-10 md:py-14 hover:bg-[#0a0a0a]/[0.02] dark:hover:bg-white/[0.02] transition-all duration-300 cursor-default"
            >
              <div className="flex flex-col md:flex-row md:items-start gap-8">
                {/* Number */}
                <span className="font-mono text-xs text-[#a3a3a3] shrink-0 mt-1 w-8">
                  {service.id}
                </span>

                {/* Content */}
                <div className="flex-1 grid grid-cols-1 md:grid-cols-3 gap-8">
                  <div className="md:col-span-1">
                    <h3 className="font-display font-bold text-3xl md:text-4xl text-[#0a0a0a] dark:text-[#e4e4e2] leading-tight tracking-tight group-hover:text-[#84eb05] transition-colors duration-300 group-hover:pl-2 md:group-hover:pl-3 transition-all">
                      {service.title}
                    </h3>
                    <p className="text-sm text-[#525252] dark:text-[#a3a3a3] mt-3 leading-relaxed">
                      {service.description}
                    </p>
                    <div className="flex items-center gap-2 mt-4">
                      <span className="material-icons-outlined text-sm text-[#a3a3a3]">schedule</span>
                      <span className="text-xs text-[#a3a3a3] font-mono">{service.duration}</span>
                    </div>
                  </div>

                  <ul className="md:col-span-1 space-y-3">
                    {service.bullets.map((bullet) => (
                      <li key={bullet} className="flex items-start gap-2 text-sm text-[#525252] dark:text-[#a3a3a3]">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#84eb05] shrink-0 mt-1.5" />
                        {bullet}
                      </li>
                    ))}
                  </ul>

                  {/* Icon */}
                  <div className="md:col-span-1 flex md:justify-end">
                    <div className="w-16 h-16 rounded-2xl border border-[#84eb05]/30 flex items-center justify-center group-hover:bg-[#84eb05] group-hover:border-[#84eb05] transition-all duration-300">
                      <span className="material-icons-outlined text-2xl text-[#84eb05] group-hover:text-black transition-colors duration-300">
                        {service.icon}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Large heading */}
      <section className="py-16 md:py-24 px-6 md:px-12 lg:px-16 bg-[#f0f0ee] dark:bg-[#0d0d0d]">
        <div className="max-w-5xl mx-auto text-center">
          <h2
            className="font-display font-black text-[#0a0a0a] dark:text-[#e4e4e2] leading-none tracking-tighter"
            style={{ fontSize: "clamp(2.5rem, 7vw, 7rem)" }}
          >
            We create websites{" "}
            <span className="text-[#84eb05]">people can&apos;t stop</span>{" "}
            scrolling through.
          </h2>
        </div>

        {/* 3D floating card effect */}
        <div className="relative flex justify-center mt-16">
          <div className="absolute inset-0 max-w-3xl mx-auto flex items-center justify-center">
            <div className="w-full h-64 bg-[#84eb05]/20 rounded-3xl blur-3xl" />
          </div>
          <div className="relative w-full max-w-3xl rounded-2xl overflow-hidden shadow-2xl" style={{ transform: "perspective(1000px) rotateX(5deg)" }}>
            <Image
              src="https://images.unsplash.com/photo-1547394765-185e1e68f34e?w=1200&q=80"
              alt="Our work"
              width={1200}
              height={600}
              className="w-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* Featured Works reverse marquee */}
      <div className="py-4 overflow-hidden border-y border-black/10 dark:border-white/10">
        <Marquee
          text="featured works"
          reverse={true}
          className="text-5xl md:text-7xl font-display font-black text-[#0a0a0a]/8 dark:text-white/5 uppercase tracking-tighter"
          speed={20}
        />
      </div>

      {/* Project Showcase */}
      <section className="py-16 md:py-24 px-6 md:px-12 lg:px-16 bg-[#e4e4e2] dark:bg-[#0a0a0a]">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {featuredProjects.map((project) => (
            <Link key={project.id} href={`/work/${project.id}`} className="group block rounded-2xl overflow-hidden">
              <div className={`relative w-full aspect-[4/3] ${project.bg} overflow-hidden rounded-2xl`}>
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover group-hover:scale-105 transition-transform duration-700"
                />
              </div>
              <div className="pt-4 pb-2">
                <p className="text-xs uppercase tracking-widest text-[#a3a3a3]">{project.category}</p>
                <h3 className="font-display font-bold text-xl text-[#0a0a0a] dark:text-[#e4e4e2] group-hover:text-[#84eb05] transition-colors duration-300 mt-1">
                  {project.title}
                </h3>
              </div>
            </Link>
          ))}

          {/* View All CTA */}
          <Link href="/work" className="group block rounded-2xl bg-[#84eb05] p-8 flex flex-col justify-between min-h-[280px] hover:bg-[#a3ff12] transition-colors duration-300">
            <div className="flex justify-between items-start">
              <span className="text-xs font-mono text-black/60 uppercase tracking-widest">Portfolio</span>
              <div className="w-10 h-10 rounded-full bg-black flex items-center justify-center group-hover:rotate-45 transition-transform duration-300">
                <span className="material-icons text-[#84eb05] text-base">arrow_forward</span>
              </div>
            </div>
            <div>
              <h3 className="font-display font-black text-3xl text-[#0a0a0a] leading-tight tracking-tighter mb-2">
                View All Projects
              </h3>
              <p className="text-sm text-black/60">Explore our full portfolio →</p>
            </div>
          </Link>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-16 md:py-24 px-6 md:px-12 lg:px-16 bg-[#121212] text-[#e4e4e2]">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          <div className="lg:sticky lg:top-24 lg:self-start">
            <p className="font-mono text-xs text-[#525252] uppercase tracking-widest mb-4">Our Process</p>
            <h2 className="font-display font-black text-4xl md:text-6xl text-[#e4e4e2] leading-none tracking-tighter mb-6">
              How we work
            </h2>
            <p className="text-sm text-[#a3a3a3] leading-relaxed mb-8 max-w-xs">
              A transparent, collaborative process designed to deliver results that exceed expectations.
            </p>
            <Link href="/about" className="inline-flex items-center gap-2 px-6 py-3 border border-white/20 rounded-full text-sm font-display font-bold uppercase tracking-widest text-[#e4e4e2] hover:bg-white/10 transition-all duration-300">
              About Us
              <span className="material-icons text-sm">arrow_outward</span>
            </Link>
          </div>

          <div className="border border-white/10 rounded-2xl overflow-hidden">
            {["01 Discovery", "02 Strategy", "03 Design & Build", "04 Launch"].map((step, i) => (
              <div key={step} className={`p-6 border-b border-white/10 last:border-b-0 ${i === 3 ? "bg-[#84eb05]" : "hover:bg-white/5"} transition-colors duration-300 group`}>
                <div className="flex items-center justify-between">
                  <span className={`font-display font-bold text-lg ${i === 3 ? "text-black" : "text-[#e4e4e2] group-hover:text-[#84eb05]"} transition-colors duration-300`}>
                    {step}
                  </span>
                  {i === 3 && (
                    <Link href="/#contact" className="inline-flex items-center gap-2 bg-black text-[#84eb05] px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider">
                      Contact Us
                      <span className="material-icons text-xs">arrow_outward</span>
                    </Link>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <FAQSection />
      <Footer />
    </main>
  );
}
