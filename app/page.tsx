"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import { Background } from "@/components/background/Background";
import { About } from "@/components/sections/About";
import { Community } from "@/components/sections/Community";
import { Footer } from "@/components/sections/Footer";
import { Hero } from "@/components/sections/Hero";
import { Roadmap } from "@/components/sections/Roadmap";
import { Tokenomics } from "@/components/sections/Tokenomics";
import { Preloader } from "@/components/preloader/Preloader";

const navItems = [
  { label: "Home", href: "#hero" },
  { label: "About", href: "#about" },
  { label: "Tokenomics", href: "#tokenomics" },
  { label: "Roadmap", href: "#roadmap" },
  { label: "Community", href: "#community" },
];

export default function Home() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handleNavClick = (href: string) => {
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
    setIsMenuOpen(false);
  };

  return (
    <>
      <Preloader />
      <Background />
      <div className="relative">
        <header className="sticky top-0 z-20 border-b border-white/10 bg-[#05070B]/80 backdrop-blur-xl">
          <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 sm:px-10 lg:px-16">
            <button
              type="button"
              onClick={() => handleNavClick("#hero")}
              className="text-sm font-semibold uppercase tracking-[0.35em] text-[#00E5A8] transition hover:text-[#00B894]"
            >
              BULLANA
            </button>

            <div className="hidden items-center gap-6 lg:flex">
              {navItems.map((item) => (
                <button
                  key={item.href}
                  type="button"
                  onClick={() => handleNavClick(item.href)}
                  className="text-sm uppercase tracking-[0.25em] text-[#B0B7C3] transition hover:text-[#00E5A8]"
                >
                  {item.label}
                </button>
              ))}
            </div>

            <button
              type="button"
              aria-label={isMenuOpen ? "Close navigation" : "Open navigation"}
              aria-expanded={isMenuOpen}
              onClick={() => setIsMenuOpen((open) => !open)}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-[#00E5A8]/30 text-[#00E5A8] transition hover:border-[#00E5A8] hover:bg-[#00E5A8]/10 lg:hidden"
            >
              {isMenuOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </nav>

          <AnimatePresence>
            {isMenuOpen ? (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2, ease: "easeOut" }}
                className="border-t border-white/10 bg-[#05070B]/95 lg:hidden"
              >
                <div className="mx-auto flex max-w-7xl flex-col px-6 py-4 sm:px-10">
                  {navItems.map((item) => (
                    <button
                      key={item.href}
                      type="button"
                      onClick={() => handleNavClick(item.href)}
                      className="rounded px-2 py-3 text-left text-sm uppercase tracking-[0.3em] text-[#B0B7C3] transition hover:text-[#00E5A8]"
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
              </motion.div>
            ) : null}
          </AnimatePresence>
        </header>

        <main>
          <Hero />
          <About />
          <Tokenomics />
          <Roadmap />
          <Community />
          <Footer />
        </main>
      </div>
    </>
  );
}
