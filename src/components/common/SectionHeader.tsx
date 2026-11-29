import React from "react";

interface SectionHeaderProps {
  kicker: string;
  title: string;
  description?: string;
}

export function SectionHeader({
  kicker,
  title,
  description,
}: SectionHeaderProps) {
  return (
    <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
      <div>
        <p className="text-sm font-semibold text-blue-600 dark:text-blue-400 mb-2 tracking-wide">
          / {kicker}
        </p>
        <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
          {title}
        </h2>
      </div>
      {description && (
        <p className="text-sm md:text-base text-slate-600 dark:text-slate-400 max-w-md leading-relaxed">
          {description}
        </p>
      )}
    </div>
  );
}
