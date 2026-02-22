"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useTheme } from "next-themes";
import { clsx } from "clsx";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/work", label: "Work" },
  { href: "/services", label: "Services" },
  { href: "/#contact", label: "Contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [time, setTime] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    setMounted(true);
    const tick = () => {
      const now = new Date();
      setTime(
        now.toLocaleTimeString("en-IN", {
          hour: "2-digit",
          minute: "2-digit",
          hour12: true,
          timeZone: "Asia/Kolkata",
        })
      );
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  const toggleTheme = () => setTheme(theme === "dark" ? "light" : "dark");
  const isDark = mounted && theme === "dark";

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 mix-blend-difference">
        <nav className="flex items-center justify-between px-6 md:px-12 lg:px-16 h-16 md:h-[72px]">
          {/* Logo */}
          <Link
            href="/"
            className="flex items-center gap-2 text-white font-display font-bold text-lg tracking-tight"
          >
            <span className="material-icons text-xl text-[#84eb05]">api</span>
            <span>creative apes</span>
          </Link>

          {/* Desktop Nav Links */}
          <ul className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className={clsx(
                    "text-sm font-medium uppercase tracking-wide px-3 py-1.5 rounded-full transition-colors duration-300",
                    pathname === link.href
                      ? "text-[#84eb05]"
                      : "text-white hover:text-[#84eb05]"
                  )}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>

          {/* Right: Time + Dark Mode */}
          <div className="flex items-center gap-3">
            <div className="hidden lg:flex flex-col items-end text-xs text-white/80 leading-tight">
              <span className="font-medium">Based in India</span>
              <span className="text-[#84eb05] font-mono">{time}</span>
            </div>

            <button
              onClick={toggleTheme}
              aria-label="Toggle theme"
              className="w-9 h-9 rounded-full border border-white/20 flex items-center justify-center text-white hover:bg-white/10 transition-all duration-300"
            >
              <span className="material-icons-outlined text-base">
                {isDark ? "light_mode" : "dark_mode"}
              </span>
            </button>

            {/* Mobile menu button */}
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="md:hidden w-9 h-9 rounded-full border border-white/20 flex items-center justify-center text-white hover:bg-white/10 transition-all duration-300"
              aria-label="Toggle menu"
            >
              <span className="material-icons-outlined text-base">
                {menuOpen ? "close" : "menu"}
              </span>
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="fixed inset-0 z-40 bg-[#0a0a0a] flex flex-col items-center justify-center">
          <ul className="flex flex-col items-center gap-6">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="text-3xl font-display font-bold text-[#e4e4e2] hover:text-[#84eb05] transition-colors duration-300 uppercase tracking-tight"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
          <p className="absolute bottom-8 text-sm text-[#525252] uppercase tracking-widest">
            creative apes © 2026
          </p>
        </div>
      )}
    </>
  );
}
