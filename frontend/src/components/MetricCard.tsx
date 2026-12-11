import React from "react";
import { LucideIcon } from "lucide-react";

interface MetricCardProps {
  label: string;
  value: string | number;
  change?: string;
  changeType?: "positive" | "negative" | "neutral";
  subtitle?: string;
  icon?: LucideIcon;
  variant?: "lavender" | "mint" | "peach" | "sky" | "white";
}

export default function MetricCard({
  label,
  value,
  change,
  changeType = "positive",
  subtitle,
  icon: Icon,
  variant = "white",
}: MetricCardProps) {
  const cardVariantClass = {
    lavender: "clay-lavender",
    mint: "clay-mint",
    peach: "clay-peach",
    sky: "clay-sky",
    white: "clay-white",
  }[variant];

  const badgeClasses = {
    positive: "clay-pill-mint",
    negative: "clay-pill-coral",
    neutral: "clay-pill-lavender",
  }[changeType];

  return (
    <div className={`${cardVariantClass} p-5 flex flex-col justify-between`}>
      <div className="flex items-center justify-between gap-2">
        <span className="text-xs font-semibold text-[#1e1b4b]/75">
          {label}
        </span>
        {Icon && (
          <div className="flex h-7 w-7 items-center justify-center rounded-full bg-white/60 text-[#1e1b4b]/70 shadow-2xs">
            <Icon className="h-3.5 w-3.5" />
          </div>
        )}
      </div>

      <div className="mt-2.5 flex flex-wrap items-center gap-2.5">
        <span className="text-3xl font-extrabold tracking-tight text-[#1e1b4b]">
          {value}
        </span>
        {change && (
          <span className={`inline-flex items-center px-2.5 py-0.5 text-[11px] font-bold ${badgeClasses}`}>
            {change}
          </span>
        )}
      </div>

      {subtitle && (
        <p className="mt-2.5 text-[11px] text-[#1e1b4b]/65 font-medium leading-relaxed">
          {subtitle}
        </p>
      )}
    </div>
  );
}
