import React from "react";
import { IProject } from "../../typescript/UserInterfaces";
import { projectEnrichmentMap } from "../../data/profileData";

interface BrowserMockupProps {
  project: IProject;
  size?: "card" | "hero";
}

export function BrowserMockup({ project, size = "card" }: BrowserMockupProps) {
  const heightClass =
    size === "hero" ? "h-64 sm:h-80 md:h-[420px]" : "h-48 sm:h-52";
  const enriched = projectEnrichmentMap[project.slug];

  if (project.imageUrl) {
    return (
      <div className="rounded-xl overflow-hidden border border-slate-200/80 dark:border-slate-800 bg-slate-100 dark:bg-slate-950 shadow-sm">
        <div className="flex items-center gap-1.5 px-3 py-2 bg-white dark:bg-slate-900 border-b border-slate-200/80 dark:border-slate-800">
          <span className="w-2.5 h-2.5 rounded-full bg-rose-400/80" />
          <span className="w-2.5 h-2.5 rounded-full bg-amber-400/80" />
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-400/80" />
          <span className="ml-2 text-[11px] font-mono text-slate-400 dark:text-slate-500 truncate">
            {project.liveUrl || `${project.slug}.app`}
          </span>
        </div>
        <div className={`${heightClass} w-full bg-slate-50 dark:bg-slate-950 overflow-hidden`}>
          <img
            src={project.imageUrl}
            alt={project.title}
            loading="lazy"
            className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
          />
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-xl overflow-hidden border border-slate-200/80 dark:border-slate-800 bg-white dark:bg-slate-950 shadow-sm">
      <div className="flex items-center justify-between px-3 py-2 bg-slate-50 dark:bg-slate-900 border-b border-slate-200/80 dark:border-slate-800">
        <div className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-rose-400/80" />
          <span className="w-2.5 h-2.5 rounded-full bg-amber-400/80" />
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-400/80" />
        </div>
        <div className="px-3 py-0.5 rounded-md bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-[11px] font-mono text-slate-500 dark:text-slate-400 truncate max-w-[70%]">
          {project.liveUrl
            ? project.liveUrl.replace(/^https?:\/\//, "")
            : `${project.slug}.dev`}
        </div>
        <div className="w-8" />
      </div>

      <div
        className={`${heightClass} w-full bg-gradient-to-br from-slate-50 via-blue-50/50 to-indigo-50/60 dark:from-slate-950 dark:via-slate-900 dark:to-blue-950/40 p-4 sm:p-6 flex flex-col justify-between relative overflow-hidden`}
      >
        <div className="absolute -right-8 -top-8 w-40 h-40 rounded-full bg-blue-500/10 dark:bg-blue-500/20 blur-2xl" />
        <div className="absolute -left-8 -bottom-8 w-40 h-40 rounded-full bg-indigo-500/10 dark:bg-indigo-500/20 blur-2xl" />

        <div className="relative z-10 flex items-center justify-between bg-white/90 dark:bg-slate-900/90 backdrop-blur rounded-lg border border-slate-200/80 dark:border-slate-800 px-3 py-2 shadow-sm">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-md bg-blue-600 text-white text-xs font-bold flex items-center justify-center">
              {project.title.charAt(0)}
            </div>
            <span className="text-xs font-bold text-slate-800 dark:text-slate-100 truncate">
              {project.title}
            </span>
          </div>
          <div className="hidden sm:flex items-center gap-2">
            <span className="h-2 w-10 rounded bg-slate-200 dark:bg-slate-700" />
            <span className="h-2 w-10 rounded bg-slate-200 dark:bg-slate-700" />
            <span className="h-5 px-2 rounded bg-slate-900 dark:bg-blue-600 text-[10px] font-semibold text-white flex items-center">
              Live App
            </span>
          </div>
        </div>

        <div className="relative z-10 grid grid-cols-12 gap-3 my-auto py-3">
          <div className="col-span-7 bg-white/95 dark:bg-slate-900/95 rounded-lg border border-slate-200/80 dark:border-slate-800 p-3 shadow-sm">
            <span className="inline-block px-2 py-0.5 rounded-full bg-blue-50 dark:bg-blue-950/70 text-blue-600 dark:text-blue-400 text-[10px] font-semibold mb-1.5">
              {project.category || "Platform"}
            </span>
            <p
              className={`${
                size === "hero" ? "text-lg sm:text-xl" : "text-xs sm:text-sm"
              } font-bold text-slate-900 dark:text-white leading-snug`}
            >
              {enriched?.previewSubtitle || project.title}
            </p>
            <div className="mt-2.5 flex flex-wrap gap-1.5">
              {(project.tags || []).slice(0, 3).map((tag) => (
                <span
                  key={tag}
                  className="px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 text-[10px] font-medium"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          <div className="col-span-5 flex flex-col gap-2">
            <div className="flex-1 bg-white/95 dark:bg-slate-900/95 rounded-lg border border-slate-200/80 dark:border-slate-800 p-2.5 shadow-sm flex flex-col justify-between">
              <div className="flex items-center justify-between">
                <span className="h-2 w-12 rounded bg-slate-200 dark:bg-slate-700" />
                <span className="w-2 h-2 rounded-full bg-emerald-500" />
              </div>
              <div className="flex items-end gap-1.5 h-10 mt-2">
                <span className="flex-1 h-4 rounded-t bg-blue-200 dark:bg-blue-900" />
                <span className="flex-1 h-7 rounded-t bg-blue-400 dark:bg-blue-700" />
                <span className="flex-1 h-5 rounded-t bg-blue-300 dark:bg-blue-800" />
                <span className="flex-1 h-9 rounded-t bg-blue-600 dark:bg-blue-500" />
                <span className="flex-1 h-6 rounded-t bg-blue-500 dark:bg-blue-600" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
