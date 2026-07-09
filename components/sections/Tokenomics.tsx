"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { SectionTitle } from "@/components/ui/SectionTitle";

const metrics = [
  { label: "Supply", value: "1B" },
  { label: "Liquidity", value: "Locked" },
  { label: "Burn", value: "Deflationary" },
  { label: "Community", value: "Rising" },
];

export function Tokenomics() {
  return (
    <section id="tokenomics" className="px-6 py-24 sm:px-10 lg:px-16">
      <div className="mx-auto max-w-7xl rounded-[2rem] border border-white/10 bg-black/30 p-8 shadow-[0_0_70px_rgba(0,229,168,0.08)] backdrop-blur-xl sm:p-10 lg:p-14">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionTitle eyebrow="Tokenomics" title="Built for motion" />
          <p className="max-w-2xl text-lg leading-8 text-[#B0B7C3]">
            Simple distribution, clear intent, and a community-first rhythm designed to stay memorable.
          </p>
        </div>
        <div className="mt-10 grid gap-4 lg:grid-cols-[1.05fr_0.95fr] lg:items-start">
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-2">
            {metrics.map((item, index) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
                className="rounded-[1.25rem] border border-[#00E5A8]/20 bg-gradient-to-br from-[#00E5A8]/10 to-transparent p-6"
              >
                <p className="text-sm uppercase tracking-[0.35em] text-[#D4AF37]">{item.label}</p>
                <p className="mt-4 text-3xl font-black text-white">{item.value}</p>
              </motion.div>
            ))}
          </div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="overflow-hidden rounded-[1.5rem] border border-[#00E5A8]/20 bg-black/25 p-2"
          >
            <Image
              src="/crypto.png"
              alt="BULLANA tokenomics energy"
              width={800}
              height={600}
              className="h-auto w-full rounded-[1.1rem] object-cover"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
