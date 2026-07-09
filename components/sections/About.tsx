"use client";

"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { SectionTitle } from "@/components/ui/SectionTitle";

export function About() {
  return (
    <section id="about" className="px-6 py-24 sm:px-10 lg:px-16">
      <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
          className="space-y-6"
        >
          <SectionTitle eyebrow="About BULLANA" title="A legend with a pulse" />
          <div className="overflow-hidden rounded-[1.5rem] border border-[#00E5A8]/20 bg-black/25 p-2 shadow-[0_0_60px_rgba(0,229,168,0.1)]">
            <Image
              src="/bull.png"
              alt="BULLANA symbolic artwork"
              width={800}
              height={600}
              className="h-auto w-full rounded-[1.2rem] object-cover"
            />
          </div>
          <div className="overflow-hidden rounded-[1.25rem] border border-white/10 bg-white/5 p-2">
            <Image
              src="/backer.png"
              alt="BULLANA community energy"
              width={800}
              height={450}
              className="h-auto w-full rounded-[0.95rem] object-cover"
            />
          </div>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="space-y-5 text-lg leading-8 text-[#B0B7C3]"
        >
          <p>
            BULLANA is not built for noise. It is built for impact, ritual, and a crowd that knows when a meme becomes myth.
          </p>
          <p>
            Every layer of the experience points toward one idea: a token with attitude, a community with momentum, and a story that refuses to fade.
          </p>
          <div className="grid gap-3 pt-3 sm:grid-cols-2">
            <div className="rounded-[1rem] border border-white/10 bg-white/5 p-4">
              <p className="text-sm uppercase tracking-[0.35em] text-[#D4AF37]">Aura</p>
              <p className="mt-2 text-white">A bold reveal with cinematic energy.</p>
            </div>
            <div className="rounded-[1rem] border border-white/10 bg-white/5 p-4">
              <p className="text-sm uppercase tracking-[0.35em] text-[#D4AF37]">Community</p>
              <p className="mt-2 text-white">Built around myth, rhythm, and momentum.</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
