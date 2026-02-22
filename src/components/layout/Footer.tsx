"use client";

import Link from "next/link";
import { useState } from "react";

const socialLinks = [
  { label: "Instagram", href: "#", icon: "camera_alt" },
  { label: "LinkedIn", href: "#", icon: "work" },
  { label: "Pinterest", href: "#", icon: "grid_view" },
  { label: "Behance", href: "#", icon: "brush" },
];

export default function Footer() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission
    alert("Thanks! We'll be in touch soon.");
    setFormData({ name: "", email: "", message: "" });
  };

  return (
    <footer id="contact" className="bg-[#0a0a0a] text-[#e4e4e2] relative overflow-hidden">
      {/* ©2026 Watermark */}
      <div className="absolute bottom-16 left-0 right-0 flex items-center justify-center pointer-events-none select-none overflow-hidden">
        <span
          className="font-display font-black text-white/5 whitespace-nowrap"
          style={{ fontSize: "18vw", lineHeight: 1 }}
        >
          ©2026
        </span>
      </div>

      <div className="relative z-10 px-6 md:px-12 lg:px-16 pt-20 pb-8">
        {/* Top Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mb-16">
          {/* Left: Heading + Contact */}
          <div>
            <h2 className="font-display font-black text-4xl md:text-6xl lg:text-7xl leading-none tracking-tighter mb-8">
              Let&apos;s create something{" "}
              <span className="text-[#84eb05]">amazing</span>{" "}
              together.
            </h2>
            <div className="space-y-4">
              <p className="text-[#a3a3a3] text-sm uppercase tracking-widest">
                Email us at
              </p>
              <a
                href="mailto:hello@creativeapes.studio"
                className="text-xl md:text-2xl font-medium hover:text-[#84eb05] transition-colors duration-300 group inline-flex items-center gap-2"
              >
                hello@creativeapes.studio
                <span className="material-icons text-base group-hover:translate-x-1 transition-transform duration-300">
                  arrow_outward
                </span>
              </a>
            </div>

            {/* Social Links */}
            <div className="flex gap-3 mt-10">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  className="w-10 h-10 rounded-full border border-white/15 flex items-center justify-center text-[#a3a3a3] hover:text-[#84eb05] hover:border-[#84eb05] transition-all duration-300"
                >
                  <span className="material-icons-outlined text-base">
                    {social.icon}
                  </span>
                </a>
              ))}
            </div>
          </div>

          {/* Right: Contact Form */}
          <form onSubmit={handleSubmit} className="space-y-6">
            <h3 className="font-display font-bold text-xl text-[#a3a3a3] uppercase tracking-widest mb-6">
              Send a message
            </h3>

            <div className="border-b border-[#333]">
              <input
                type="text"
                placeholder="Your Name"
                value={formData.name}
                onChange={(e) =>
                  setFormData({ ...formData, name: e.target.value })
                }
                className="w-full bg-transparent py-3 text-sm text-[#e4e4e2] placeholder-[#525252] focus:placeholder-[#777] transition-colors duration-300"
                required
              />
            </div>

            <div className="border-b border-[#333]">
              <input
                type="email"
                placeholder="Email Address"
                value={formData.email}
                onChange={(e) =>
                  setFormData({ ...formData, email: e.target.value })
                }
                className="w-full bg-transparent py-3 text-sm text-[#e4e4e2] placeholder-[#525252] focus:placeholder-[#777] transition-colors duration-300"
                required
              />
            </div>

            <div className="border-b border-[#333]">
              <textarea
                placeholder="Tell us about your project..."
                rows={4}
                value={formData.message}
                onChange={(e) =>
                  setFormData({ ...formData, message: e.target.value })
                }
                className="w-full bg-transparent py-3 text-sm text-[#e4e4e2] placeholder-[#525252] focus:placeholder-[#777] resize-none transition-colors duration-300"
                required
              />
            </div>

            <button
              type="submit"
              className="w-full bg-[#84eb05] text-[#0a0a0a] py-4 rounded-lg font-display font-bold text-sm uppercase tracking-widest hover:bg-[#a3ff12] transition-colors duration-300"
            >
              Send Message
            </button>
          </form>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-[#525252] uppercase tracking-widest">
          <div className="flex items-center gap-2">
            <span className="material-icons text-sm text-[#84eb05]">api</span>
            <span>Creative Apes Studio</span>
          </div>

          <div className="flex gap-6">
            <Link href="/work" className="hover:text-[#84eb05] transition-colors duration-300">
              Work
            </Link>
            <Link href="/services" className="hover:text-[#84eb05] transition-colors duration-300">
              Services
            </Link>
            <Link href="/about" className="hover:text-[#84eb05] transition-colors duration-300">
              About
            </Link>
          </div>

          <div className="flex items-center gap-2">
            <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#84eb05] animate-pulse" />
            <span>All Systems Operational</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
