import React from "react";
import { ArrowUpRight, ExternalLink, Github, Smartphone } from "lucide-react";
import { Link } from "react-router-dom";
import { IProject } from "../../typescript/UserInterfaces";
import { BrowserMockup } from "../common/BrowserMockup";

interface ProjectCardProps {
  project: IProject;
}

const SCOPE_STYLES: Record<string, string> = {
  Personal:
    "bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300 border-blue-200 dark:border-blue-800/80",
  Freelance:
    "bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 border-emerald-200 dark:border-emerald-800/80",
  Company:
    "bg-violet-50 dark:bg-violet-950/60 text-violet-700 dark:text-violet-300 border-violet-200 dark:border-violet-800/80",
  GitHub:
    "bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700",
};

export function ProjectCard({ project }: ProjectCardProps) {
  const categoryKey = project.category || "GitHub";
  const scopeBadgeStyle = SCOPE_STYLES[categoryKey] || SCOPE_STYLES.GitHub;

  return (
    <article className="group bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/90 dark:border-slate-800 p-5 shadow-card hover:shadow-card-hover hover:border-slate-300 dark:hover:border-slate-700 transition-all duration-300 flex flex-col">
      <Link
        to={`/projects/${project.slug}`}
        className="block focus:outline-none"
        aria-label={`View ${project.title} details`}
      >
        <BrowserMockup project={project} size="card" />
      </Link>

      <div className="mt-5 flex-1 flex flex-col">
        <div className="flex items-center justify-between gap-2 mb-2">
          <span
            className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-semibold border ${scopeBadgeStyle}`}
          >
            {project.scopeLabel || categoryKey}
          </span>

          <div className="flex items-center gap-1.5 shrink-0">
            {project.playStoreUrl && (
              <a
                href={project.playStoreUrl}
                target="_blank"
                rel="noopener noreferrer"
                title="View on Google Play Store"
                aria-label={`${project.title} on Google Play Store`}
                className="p-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-emerald-600 dark:text-emerald-400 hover:bg-emerald-50 dark:hover:bg-emerald-950/50 hover:border-emerald-200 dark:hover:border-emerald-800 transition-colors"
              >
                <Smartphone className="w-3.5 h-3.5" />
              </a>
            )}
            {project.codeUrl && (
              <a
                href={project.codeUrl}
                target="_blank"
                rel="noopener noreferrer"
                title="View Source Code"
                aria-label={`${project.title} source code`}
                className="p-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
              >
                <Github className="w-3.5 h-3.5" />
              </a>
            )}
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                title="Open Live Website"
                aria-label={`${project.title} live website`}
                className="p-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-500 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 hover:border-blue-200 dark:hover:border-blue-800 hover:bg-blue-50/50 dark:hover:bg-blue-950/50 transition-colors"
              >
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            )}
          </div>
        </div>

        <Link
          to={`/projects/${project.slug}`}
          className="inline-flex items-center gap-1.5 text-lg sm:text-xl font-bold text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors"
        >
          <span>{project.title}</span>
          <ArrowUpRight className="w-4 h-4 text-slate-400 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors shrink-0" />
        </Link>

        <p className="mt-2 text-sm text-slate-600 dark:text-slate-400 leading-relaxed line-clamp-2 flex-1">
          {project.description}
        </p>

        <div className="mt-4 pt-4 border-t border-slate-100 dark:border-slate-800 flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap gap-1.5">
            {(project.tags || []).slice(0, 4).map((tag) => (
              <span
                key={tag}
                className="px-2.5 py-1 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-xs font-medium"
              >
                {tag}
              </span>
            ))}
          </div>

          <Link
            to={`/projects/${project.slug}`}
            className="text-xs font-semibold text-blue-600 dark:text-blue-400 hover:underline whitespace-nowrap"
          >
            Case study →
          </Link>
        </div>
      </div>
    </article>
  );
}
