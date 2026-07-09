"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/Button";

const socials = [
  { label: "X", href: "https://x.com/1bull_mama", variant: "secondary" as const },
  { label: "Telegram", href: "https://t.me", variant: "ghost" as const },
];

export function Hero() {
  return (
    <section id="hero" className="relative flex min-h-screen items-center px-6 py-24 sm:px-10 lg:px-16">
      <div className="mx-auto grid w-full max-w-7xl items-center gap-10 lg:grid-cols-[1.1fr_0.9fr]">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="space-y-8"
        >
          <div className="flex items-center gap-4">
            <div className="flex h-14 w-14 items-center justify-center rounded-full border border-[#00E5A8]/40 bg-[#00E5A8]/10">
              <Image src="/logo1.png" alt="BULLANA logo" width={40} height={40} />
            </div>
            <p className="text-[0.75rem] uppercase tracking-[0.6em] text-[#B0B7C3]">
              meme coin • mythic launch
            </p>
          </div>

          <div className="space-y-5">
            <h1 className="text-5xl font-black uppercase leading-[0.9] tracking-[0.2em] text-white sm:text-6xl lg:text-7xl">
              BULLANA
            </h1>
            <p className="max-w-xl text-xl text-[#B0B7C3] sm:text-2xl">
              The spark that turns chaos into legend.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <Button href="#community">Buy</Button>
            <Button href="#tokenomics" variant="secondary">
              Chart
            </Button>
          </div>

          <div className="flex flex-wrap gap-3">
            {socials.map((item) => (
              <Button key={item.label} href={item.href} variant={item.variant} target="_blank">
                {item.label}
              </Button>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.15, ease: "easeOut" }}
          className="relative"
        >
          <div className="absolute inset-0 rounded-[2rem] bg-[#00E5A8]/20 blur-[80px]" />
          <div className="absolute -left-7 top-6 h-24 w-24 rounded-full border border-[#D4AF37]/30 bg-[#D4AF37]/10 blur-2xl" />
          <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-black/30 p-3 shadow-[0_0_90px_rgba(0,229,168,0.16)] backdrop-blur-xl">
            <div className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-white/20 to-transparent" />
            <Image
              src="/main1.png"
              alt="BULLANA character artwork"
              width={900}
              height={1100}
              priority
              className="h-auto w-full rounded-[1.5rem] object-cover"
            />
          </div>
          <div className="absolute -bottom-5 right-4 w-28 overflow-hidden rounded-[1rem] border border-[#00E5A8]/20 bg-black/50 p-2 shadow-[0_0_35px_rgba(0,229,168,0.15)] backdrop-blur-md sm:w-36">
            <Image
              src="/queen.png"
              alt="BULLANA mythic emblem"
              width={300}
              height={300}
              className="h-auto w-full rounded-[0.75rem] object-cover"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
