import Image from "next/image";

export function Background() {
  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <Image
        src="/hero-bg.jpg"
        alt=""
        fill
        priority
        className="object-cover opacity-35"
      />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(0,229,168,0.16),_transparent_45%),linear-gradient(120deg,_rgba(5,7,11,0.95),_rgba(5,7,11,0.7))]" />
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(5,7,11,0.25),rgba(5,7,11,0.95))]" />
    </div>
  );
}
