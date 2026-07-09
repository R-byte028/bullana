import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { SectionTitle } from "@/components/ui/SectionTitle";

export function Community() {
  return (
    <section id="community" className="px-6 py-24 sm:px-10 lg:px-16">
      <div className="mx-auto max-w-7xl rounded-[2rem] border border-[#00E5A8]/20 bg-[linear-gradient(135deg,rgba(0,229,168,0.14),rgba(0,0,0,0.3))] p-8 shadow-[0_0_70px_rgba(0,229,168,0.1)] sm:p-10 lg:p-14">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionTitle eyebrow="Community" title="Join the wave" />
          <p className="max-w-2xl text-lg leading-8 text-[#B0B7C3]">
            Connect with the circle before the next chapter begins.
          </p>
        </div>
        <div className="mt-8 grid gap-6 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <div className="overflow-hidden rounded-[1.5rem] border border-white/10 bg-black/25 p-2">
            <Image
              src="/moonholder.png"
              alt="BULLANA community reveal"
              width={800}
              height={560}
              className="h-auto w-full rounded-[1.1rem] object-cover"
            />
          </div>
          <div>
            <div className="flex flex-wrap gap-3">
              <Button href="https://x.com/1bull_mama" target="_blank">X</Button>
              <Button href="https://t.me" target="_blank" variant="secondary">
                Telegram
              </Button>
              <Button href="#hero" variant="ghost">
                Back to top
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
