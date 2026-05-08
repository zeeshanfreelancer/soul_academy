import type { ReactNode } from "react";

export function SectionHeading({
  kicker,
  title,
  subtitle,
  align = "center",
}: {
  kicker?: ReactNode;
  title: ReactNode;
  subtitle?: ReactNode;
  align?: "left" | "center";
}) {
  const alignClass = align === "left" ? "text-left" : "text-center";
  return (
    <div className={`mx-auto max-w-[820px] ${alignClass}`}>
      {kicker ? (
        <div className="text-[12px] font-semibold tracking-[0.22em] text-[#B55A17]">
          {kicker}
        </div>
      ) : null}
      <h2 className="mt-3 font-[var(--font-display)] text-[28px] leading-[1.14] text-[#1B1B1B] sm:text-[34px]">
        {title}
      </h2>
      {subtitle ? (
        <p className="mt-3 text-[15px] leading-[1.7] text-[#585858]">
          {subtitle}
        </p>
      ) : null}
    </div>
  );
}

