import React, { useEffect, useMemo, useState } from "react";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { PROJECT_CATEGORIES } from "../../data/profileData";
import { fetchProjects } from "../../services";
import { IProject, ProjectCategory } from "../../typescript/UserInterfaces";
import { SectionHeader } from "../common/SectionHeader";
import { ProjectCard } from "../projects/ProjectCard";

export function ProjectsSection() {
  const [projects, setProjects] = useState<IProject[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeCategory, setActiveCategory] = useState<"All" | ProjectCategory>(
    "All"
  );

  useEffect(() => {
    let mounted = true;
    fetchProjects()
      .then((data) => {
        if (mounted) setProjects(data);
      })
      .finally(() => {
        if (mounted) setLoading(false);
      });
    return () => {
      mounted = false;
    };
  }, []);

  const filteredProjects = useMemo(() => {
    const list =
      activeCategory === "All"
        ? projects
        : projects.filter((p) =>
            (p.categories || [p.category]).includes(activeCategory)
          );
    return list.slice(0, 6);
  }, [projects, activeCategory]);

  return (
    <section
      id="work"
      className="py-16 sm:py-20 bg-[#F8FAFC] dark:bg-slate-950 border-b border-slate-200/80 dark:border-slate-800/80 transition-colors duration-200"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          kicker="My Work"
          title="Selected Projects"
          description="Separated across personal products (Web & Play Store), freelance SaaS builds, company platforms, and GitHub projects."
        />

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap items-center gap-2 mb-8">
          {PROJECT_CATEGORIES.map((category) => {
            const active = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setActiveCategory(category)}
                className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-all ${
                  active
                    ? "bg-slate-900 dark:bg-blue-600 text-white shadow-sm"
                    : "bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700 hover:text-slate-900 dark:hover:text-white"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* 2-Column Project Grid */}
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[0, 1, 2, 3].map((idx) => (
              <div
                key={idx}
                className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-5 animate-pulse space-y-4"
              >
                <div className="h-48 rounded-xl bg-slate-100 dark:bg-slate-800" />
                <div className="h-5 w-1/2 rounded bg-slate-100 dark:bg-slate-800" />
                <div className="h-4 w-full rounded bg-slate-100 dark:bg-slate-800" />
              </div>
            ))}
          </div>
        ) : filteredProjects.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredProjects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        ) : (
          <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-10 text-center">
            <p className="text-slate-600 dark:text-slate-400 text-sm">
              No featured projects in{" "}
              <span className="font-semibold text-slate-900 dark:text-white">
                {activeCategory}
              </span>{" "}
              yet.
            </p>
            <button
              type="button"
              onClick={() => setActiveCategory("All")}
              className="mt-3 text-sm font-semibold text-blue-600 dark:text-blue-400 hover:underline"
            >
              Show all projects
            </button>
          </div>
        )}

        {/* View All Projects CTA */}
        <div className="mt-10 flex justify-center">
          <Link
            to="/projects"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-slate-900 dark:bg-blue-600 text-white text-sm font-semibold hover:bg-blue-600 dark:hover:bg-blue-500 transition-colors shadow-sm"
          >
            View All Projects ({projects.length})
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
