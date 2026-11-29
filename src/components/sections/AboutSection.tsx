import React from "react";
import { Code2, Lightbulb, Rocket, Terminal } from "lucide-react";
import { aboutPillars, profileData } from "../../data/profileData";

const PILLAR_ICONS = {
  code: Code2,
  lightbulb: Lightbulb,
  rocket: Rocket,
};

export function AboutSection() {
  return (
    <section
      id="about"
      className="py-16 sm:py-20 bg-white dark:bg-slate-900/40 border-b border-slate-200/80 dark:border-slate-800/80 transition-colors duration-200"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <p className="text-sm font-semibold text-blue-600 dark:text-blue-400 mb-3 tracking-wide">
          / About Me
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Bio Column */}
          <div className="lg:col-span-7 space-y-5">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
              Hi, I&apos;m {profileData.personal_details.first_name}{" "}
              {profileData.personal_details.last_name}
            </h2>
            <p className="text-lg sm:text-xl font-medium text-slate-800 dark:text-slate-200 leading-snug">
              Full Stack Software Engineer, product builder and problem solver
              based in Uttar Pradesh, India.
            </p>
            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 leading-relaxed">
              I enjoy building useful products, solving real problems and
              turning ideas into reliable, scalable software. Currently working
              at{" "}
              <span className="font-semibold text-slate-900 dark:text-white">
                Pickwatch
              </span>
              , while building personal products like{" "}
              <span className="font-semibold text-slate-900 dark:text-white">
                SarkarSaathi
              </span>{" "}
              (Web &amp; Play Store),{" "}
              <span className="font-semibold text-slate-900 dark:text-white">
                QuickHelp Services
              </span>
              , and{" "}
              <span className="font-semibold text-slate-900 dark:text-white">
                TheIntelligentDev
              </span>
              .
            </p>
            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 leading-relaxed">
              I leverage modern AI-assisted engineering workflows, LLM/NLP
              integrations, containerized deployments (Docker Compose, GHCR,
              Caddy, Cloudflare, AWS Lightsail), and observability tools like
              Sentry and Firebase to ship production-grade software end-to-end.
            </p>
          </div>

          {/* Right Workspace Visual Card */}
          <div className="lg:col-span-5">
            <div className="relative rounded-2xl bg-gradient-to-br from-slate-900 via-slate-800 to-blue-950 p-5 sm:p-6 shadow-card border border-slate-800 overflow-hidden">
              <div className="absolute -right-10 -top-10 w-44 h-44 rounded-full bg-blue-500/20 blur-2xl" />
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-rose-400" />
                  <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
                </div>
                <span className="inline-flex items-center gap-1.5 text-[11px] font-mono text-slate-400">
                  <Terminal className="w-3.5 h-3.5 text-blue-400" />
                  asif.config.ts
                </span>
              </div>

              <pre className="font-mono text-xs sm:text-[13px] leading-relaxed text-slate-200 overflow-x-auto">
                <code>
                  <span className="text-blue-400">export const</span>{" "}
                  <span className="text-emerald-300">engineer</span> = {"{\n"}
                  {"  "}name:{" "}
                  <span className="text-amber-300">
                    &quot;Mohammad Asif&quot;
                  </span>
                  ,{"\n"}
                  {"  "}role:{" "}
                  <span className="text-amber-300">
                    &quot;Software Engineer @ Pickwatch&quot;
                  </span>
                  ,{"\n"}
                  {"  "}focus: [
                  <span className="text-sky-300">&quot;Web&quot;</span>,{" "}
                  <span className="text-sky-300">&quot;Mobile&quot;</span>,{" "}
                  <span className="text-sky-300">&quot;AI&quot;</span>,{" "}
                  <span className="text-sky-300">&quot;Infra&quot;</span>],
                  {"\n"}
                  {"  "}infra:{" "}
                  <span className="text-amber-300">
                    &quot;Docker • Caddy • Cloudflare • AWS&quot;
                  </span>
                  ,{"\n"}
                  {"  "}workflow:{" "}
                  <span className="text-emerald-400">
                    &quot;AI-assisted • Idea to Production&quot;
                  </span>
                  {"\n"}
                  {"};"}
                </code>
              </pre>
            </div>
          </div>
        </div>

        {/* Bottom 3-Column Pillars: Build, Solve, Ship */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-5">
          {aboutPillars.map((pillar) => {
            const Icon = PILLAR_ICONS[pillar.iconName];
            return (
              <div
                key={pillar.title}
                className="flex items-start gap-4 p-5 rounded-xl bg-[#F8FAFC] dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 hover:border-blue-200 dark:hover:border-blue-800 hover:bg-blue-50/30 dark:hover:bg-blue-950/30 transition-colors"
              >
                <div className="w-10 h-10 rounded-lg bg-blue-50 dark:bg-blue-950/70 border border-blue-100 dark:border-blue-900/70 flex items-center justify-center text-blue-600 dark:text-blue-400 shrink-0">
                  <Icon className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-slate-900 dark:text-white">
                    {pillar.title}
                  </h3>
                  <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
                    {pillar.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
