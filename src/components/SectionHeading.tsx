interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
}: SectionHeadingProps) {
  const alignment = align === "center" ? "text-center mx-auto" : "text-left";

  return (
    <div className={`max-w-2xl mb-10 md:mb-12 ${alignment}`}>
      {eyebrow && (
        <span className="inline-block text-xs sm:text-sm font-semibold uppercase tracking-[0.16em] text-[#63D6A5] mb-3">
          {eyebrow}
        </span>
      )}
      <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[#F1F5F9] leading-tight">
        {title}
      </h2>
      {description && (
        <p className="mt-3 text-base sm:text-lg text-[#A5B4C8] leading-relaxed">
          {description}
        </p>
      )}
    </div>
  );
}
