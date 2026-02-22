import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Image from "next/image";
import Link from "next/link";

export const metadata = {
  title: "About — Creative Apes",
  description: "We are a digital design studio based in India.",
};

export default function AboutPage() {
  return (
    <main className="bg-[#e4e4e2] dark:bg-[#0a0a0a] min-h-screen">
      <Navbar />

      {/* Hero */}
      <section className="pt-32 pb-16 px-6 md:px-12 lg:px-16">
        <div className="flex items-center gap-3 mb-8">
          <span className="font-mono text-xs text-[#525252] dark:text-[#a3a3a3] uppercase tracking-widest">
            (CAD# — 00)
          </span>
          <span className="w-8 h-px bg-[#0a0a0a]/30 dark:bg-white/30" />
          <span className="font-mono text-xs text-[#525252] dark:text-[#a3a3a3] uppercase tracking-widest">
            About Us
          </span>
        </div>

        <h1
          className="font-display font-black text-[#0a0a0a] dark:text-[#e4e4e2] leading-none tracking-tighter mb-8"
          style={{ fontSize: "clamp(3rem, 9vw, 9rem)" }}
        >
          We are
          <br />
          <span className="text-[#84eb05]">Creative Apes</span>
        </h1>

        <p className="max-w-2xl text-lg md:text-xl text-[#525252] dark:text-[#a3a3a3] leading-relaxed">
          A digital design studio based in India. We craft bold brand identities, immersive web experiences, and motion content that makes people stop scrolling and start engaging.
        </p>
      </section>

      {/* Image */}
      <section className="px-6 md:px-12 lg:px-16 pb-16">
        <div className="relative w-full aspect-video rounded-2xl overflow-hidden">
          <Image
            src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=1600&q=80"
            alt="Creative Apes Team"
            fill
            sizes="100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
        </div>
      </section>

      {/* Values */}
      <section className="py-16 md:py-24 px-6 md:px-12 lg:px-16 bg-[#121212] text-[#e4e4e2]">
        <h2 className="font-display font-black text-4xl md:text-6xl leading-none tracking-tighter mb-16 text-[#84eb05]">
          What drives us
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-0">
          {[
            { title: "Craft", desc: "Every pixel matters. We obsess over details that most people never notice — but they always feel." },
            { title: "Intent", desc: "Design without strategy is just decoration. Every decision we make serves a purpose." },
            { title: "Impact", desc: "We measure success by the results our work creates for our clients and their audiences." },
          ].map((val, i) => (
            <div key={val.title} className="border-t border-white/10 md:border-l first:border-l-0 py-10 px-6 md:px-8">
              <span className="font-mono text-xs text-[#525252] mb-4 block">0{i + 1}</span>
              <h3 className="font-display font-bold text-2xl text-[#e4e4e2] mb-3">{val.title}</h3>
              <p className="text-sm text-[#a3a3a3] leading-relaxed">{val.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 md:py-24 px-6 md:px-12 lg:px-16 text-center">
        <h2 className="font-display font-black text-4xl md:text-6xl text-[#0a0a0a] dark:text-[#e4e4e2] leading-none tracking-tighter mb-6">
          Ready to work together?
        </h2>
        <Link
          href="/#contact"
          className="inline-flex items-center gap-2 bg-[#84eb05] text-black px-8 py-4 rounded-full font-display font-bold text-sm uppercase tracking-widest hover:bg-[#a3ff12] transition-colors duration-300"
        >
          Start a Project
          <span className="material-icons text-sm">arrow_forward</span>
        </Link>
      </section>

      <Footer />
    </main>
  );
}
