"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { SectionTitle } from "@/components/ui/SectionTitle";

const steps = [
  { phase: "01", title: "Arrival", text: "The reveal. The aura. The first wave of believers." },
  { phase: "02", title: "Momentum", text: "Community rituals, launches, and the spread of the myth." },
  { phase: "03", title: "Legend", text: "A culture forms around the symbol and the story never ends." },
];

export function Roadmap() {
  return (
    <section id="roadmap" className="px-6 py-24 sm:px-10 lg:px-16">
      <div className="mx-auto max-w-7xl">
        <SectionTitle eyebrow="Roadmap" title="The rise is cinematic" />
        <div className="mt-10 grid gap-5 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6 }}
            className="overflow-hidden rounded-[1.5rem] border border-[#00E5A8]/20 bg-black/25 p-2"
          >
            <Image
              src="/charge.png"
              alt="BULLANA roadmap energy"
              width={800}
              height={600}
              className="h-auto w-full rounded-[1.1rem] object-cover"
            />
          </motion.div>
          <div className="grid gap-5 lg:grid-cols-1">
            {steps.map((step, index) => (
              <motion.div
                key={step.phase}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.55, delay: index * 0.08 }}
                className="rounded-[1.5rem] border border-white/10 bg-white/5 p-7"
              >
                <p className="text-sm uppercase tracking-[0.4em] text-[#D4AF37]">{step.phase}</p>
                <h3 className="mt-4 text-2xl font-bold text-white">{step.title}</h3>
                <p className="mt-3 text-base leading-7 text-[#B0B7C3]">{step.text}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
