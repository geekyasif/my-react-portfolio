import React, { useEffect, useState } from "react";
import {
  ArrowLeft,
  ArrowUpRight,
  Code2,
  Layers,
  Smartphone,
  UserCheck,
} from "lucide-react";
import { Link, useParams } from "react-router-dom";
import { BrowserMockup } from "../../components/common/BrowserMockup";
import MarkdownEditor from "../../components/markdownEditor";
import { fetchProjectDetails, fetchProjects } from "../../services";
import { IProject } from "../../typescript/UserInterfaces";

function ProjectDetails() {
  const { slug } = useParams<{ slug: string }>();
  const [project, setProject] = useState<IProject | null>(null);
  const [markdown, setMarkdown] = useState<string>("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    window.scrollTo({ top: 0 });
    if (!slug) return;

    let mounted = true;
    setLoading(true);

    Promise.allSettled([fetchProjects(), fetchProjectDetails(slug)]).then(
      ([projectsResult, mdResult]) => {
        if (!mounted) return;

        if (projectsResult.status === "fulfilled") {
          const matched = projectsResult.value.find((p) => p.slug === slug);
          if (matched) setProject(matched);
        }

        if (mdResult.status === "fulfilled" && mdResult.value) {
          setMarkdown(mdResult.value);
        } else {
          setMarkdown("");
        }

        setLoading(false);
      }
    );

    return () => {
      mounted = false;
    };
  }, [slug]);

  const title =
    project?.title ||
    (slug
      ? slug
          .split("-")
          .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
          .join(" ")
      : "Project");

  return (
    <main className="py-10 sm:py-14 bg-[#F8FAFC] dark:bg-slate-950 min-h-[calc(100vh-140px)] transition-colors duration-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400 mb-6">
          <Link
            to="/projects"
            className="inline-flex items-center gap-1.5 hover:text-slate-900 dark:hover:text-white font-medium transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Work
          </Link>
          <span>/</span>
          <span className="font-semibold text-slate-900 dark:text-white truncate">
            {title}
          </span>
        </div>

        {/* Project Header Row */}
        <div className="flex flex-col md:flex-row md:items-start justify-between gap-6 mb-8">
          <div className="space-y-3 max-w-2xl">
            <div className="flex flex-wrap items-center gap-3">
              <div className="w-11 h-11 rounded-xl bg-blue-600 text-white font-bold text-lg flex items-center justify-center shadow-sm">
                {title.charAt(0)}
              </div>
              <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
                {title}
              </h1>
              <div className="flex flex-wrap gap-1.5">
                {(project?.categories || ["Web App"]).map((cat) => (
                  <span
                    key={cat}
                    className="px-3 py-1 rounded-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs font-semibold text-slate-700 dark:text-slate-300"
                  >
                    {cat}
                  </span>
                ))}
              </div>
            </div>

            {project?.description && (
              <p className="text-base sm:text-lg text-slate-600 dark:text-slate-400 leading-relaxed">
                {project.description}
              </p>
            )}
          </div>

          <div className="flex flex-wrap md:flex-col gap-3 shrink-0">
            {project?.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-slate-900 dark:bg-blue-600 text-white text-sm font-semibold hover:bg-blue-600 dark:hover:bg-blue-500 transition-colors shadow-sm min-w-[168px]"
              >
                Live Website
                <ArrowUpRight className="w-4 h-4" />
              </a>
            )}
            {project?.playStoreUrl && (
              <a
                href={project.playStoreUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-emerald-600 text-white text-sm font-semibold hover:bg-emerald-500 transition-colors shadow-sm min-w-[168px]"
              >
                Play Store App
                <Smartphone className="w-4 h-4" />
              </a>
            )}
            {project?.codeUrl && (
              <a
                href={project.codeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-slate-100 text-sm font-semibold hover:border-slate-300 dark:hover:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors shadow-sm min-w-[168px]"
              >
                View Code
                <Code2 className="w-4 h-4 text-slate-600 dark:text-slate-400" />
              </a>
            )}
          </div>
        </div>

        {/* Hero Preview Mockup */}
        {project ? (
          <div className="mb-10">
            <BrowserMockup project={project} size="hero" />
          </div>
        ) : (
          loading && (
            <div className="h-72 sm:h-96 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 animate-pulse mb-10" />
          )
        )}

        {/* Overview (2/3) + Role & Tech Sidebar (1/3) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-8 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/90 dark:border-slate-800 p-6 sm:p-8 shadow-card">
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">
              Overview
            </h2>

            {loading ? (
              <div className="space-y-3 animate-pulse">
                <div className="h-4 w-3/4 rounded bg-slate-100 dark:bg-slate-800" />
                <div className="h-4 w-full rounded bg-slate-100 dark:bg-slate-800" />
                <div className="h-4 w-5/6 rounded bg-slate-100 dark:bg-slate-800" />
              </div>
            ) : markdown ? (
              <MarkdownEditor content={markdown} />
            ) : (
              <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                {project?.description ||
                  "Detailed case study documentation for this project is currently being updated."}
              </p>
            )}
          </div>

          <aside className="lg:col-span-4 space-y-6">
            <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/90 dark:border-slate-800 p-6 shadow-card">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-9 h-9 rounded-lg bg-blue-50 dark:bg-blue-950/70 border border-blue-100 dark:border-blue-900/70 text-blue-600 dark:text-blue-400 flex items-center justify-center">
                  <UserCheck className="w-4 h-4" />
                </div>
                <h3 className="text-base font-bold text-slate-900 dark:text-white">
                  My Role
                </h3>
              </div>
              <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                {project?.role ||
                  "Full Stack Development, system design, API integration, and deployment."}
              </p>
            </div>

            {project?.tags && project.tags.length > 0 && (
              <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/90 dark:border-slate-800 p-6 shadow-card">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-9 h-9 rounded-lg bg-blue-50 dark:bg-blue-950/70 border border-blue-100 dark:border-blue-900/70 text-blue-600 dark:text-blue-400 flex items-center justify-center">
                    <Layers className="w-4 h-4" />
                  </div>
                  <h3 className="text-base font-bold text-slate-900 dark:text-white">
                    Tech Stack
                  </h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1.5 rounded-lg bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {project?.slug === "sarkarsaathi" && (
              <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/90 dark:border-slate-800 p-6 shadow-card">
                <h3 className="text-base font-bold text-slate-900 dark:text-white mb-3">
                  Google Play Store Release
                </h3>
                <a
                  href={project.playStoreUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800 hover:border-emerald-400 transition-colors"
                >
                  <img
                    src="/sarkarsaathi-playstore.png"
                    alt="SarkarSaathi on Google Play Store"
                    className="w-full h-auto object-cover"
                  />
                </a>
              </div>
            )}
          </aside>
        </div>
      </div>
    </main>
  );
}

export default ProjectDetails;
