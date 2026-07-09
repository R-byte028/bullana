type SectionTitleProps = {
  eyebrow: string;
  title: string;
  align?: "left" | "center";
  className?: string;
};

export function SectionTitle({
  eyebrow,
  title,
  align = "left",
  className = "",
}: SectionTitleProps) {
  return (
    <div className={`space-y-3 ${align === "center" ? "text-center" : "text-left"} ${className}`}>
      <p className="text-[0.7rem] font-semibold uppercase tracking-[0.5em] text-[#00E5A8]">
        {eyebrow}
      </p>
      <h2 className="text-3xl font-black uppercase tracking-[0.18em] text-white sm:text-4xl">
        {title}
      </h2>
    </div>
  );
}
