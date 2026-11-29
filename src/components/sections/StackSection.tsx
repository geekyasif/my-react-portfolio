import React from "react";
import { Cloud, Cpu, LayoutGrid, Server } from "lucide-react";
import { stackCategories } from "../../data/profileData";
import { SectionHeader } from "../common/SectionHeader";
import { TechIcon } from "../common/TechIcons";

const CATEGORY_ICONS = {
  layout: LayoutGrid,
  server: Server,
  database: Cloud,
  wrench: Cpu,
};

export function StackSection() {
  return (
    <section
      id="stack"
      className="py-16 sm:py-20 bg-white dark:bg-slate-900/40 border-b border-slate-200/80 dark:border-slate-800/80 transition-colors duration-200"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          kicker="My Stack"
          title="Engineering Stack"
          description="Technologies and tools I use to design, build, deploy and maintain modern applications."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {stackCategories.map((category) => {
            const CategoryIcon = CATEGORY_ICONS[category.iconName];
            return (
              <div
                key={category.id}
                className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/90 dark:border-slate-800 p-6 shadow-card hover:border-slate-300 dark:hover:border-slate-700 transition-colors"
              >
                <div className="flex items-start gap-4 mb-6">
                  <div className="w-11 h-11 rounded-xl bg-blue-50 dark:bg-blue-950/70 border border-blue-100 dark:border-blue-900/70 flex items-center justify-center text-blue-600 dark:text-blue-400 shrink-0">
                    <CategoryIcon className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                      {category.title}
                    </h3>
                    <p className="text-sm text-slate-500 dark:text-slate-400 mt-0.5">
                      {category.description}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap gap-3 sm:gap-4 pt-2">
                  {category.items.map((tech) => (
                    <div
                      key={tech.name}
                      className="flex flex-col items-center justify-center min-w-[68px] px-2.5 py-2.5 rounded-xl bg-slate-50/80 dark:bg-slate-800/70 border border-slate-200/70 dark:border-slate-700/80 hover:bg-white dark:hover:bg-slate-800 hover:border-blue-200 dark:hover:border-blue-700 hover:shadow-sm transition-all"
                    >
                      <TechIcon iconKey={tech.iconKey} className="w-7 h-7" />
                      <span className="mt-2 text-xs font-medium text-slate-700 dark:text-slate-300 whitespace-nowrap">
                        {tech.name}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
