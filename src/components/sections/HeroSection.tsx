import React, { useState } from "react";
import {
  ArrowRight,
  Briefcase,
  Code2,
  Download,
  HeartHandshake,
  Layers,
  Users,
} from "lucide-react";
import { heroHighlights } from "../../data/profileData";
import { ResumeModal } from "../common/ResumeModal";

const HIGHLIGHT_ICONS = {
  briefcase: Briefcase,
  layers: Layers,
  heart: HeartHandshake,
  users: Users,
};

export function HeroSection() {
  const [resumeOpen, setResumeOpen] = useState(false);

  const scrollToWork = () => {
    const el = document.getElementById("work");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="home"
      className="hero-radial-bg border-b border-slate-200/80 dark:border-slate-800/80"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 sm:pt-14 lg:pt-16 pb-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          {/* Left Copy Column */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm text-xs sm:text-sm font-medium text-slate-700 dark:text-slate-300">
              <span role="img" aria-label="wave">
                👋
              </span>
              <span>Hi, I&apos;m Mohammad Asif</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-[3.5rem] font-extrabold text-slate-900 dark:text-white tracking-tight leading-[1.08]">
              Full Stack
              <br />
              Software Engineer
              <br />
              <span className="text-slate-900 dark:text-white">&amp; </span>
              <span className="text-blue-600 dark:text-blue-400">
                Product Builder.
              </span>
            </h1>

            <p className="text-base sm:text-lg text-slate-600 dark:text-slate-400 max-w-xl leading-relaxed">
              I build scalable web and mobile applications, turn ideas into real
              products, and solve real-world problems with clean, reliable and
              user-centric software.
            </p>

            <div className="flex flex-wrap items-center gap-3.5 pt-1">
              <button
                type="button"
                onClick={scrollToWork}
                className="inline-flex items-center gap-2.5 px-6 py-3 rounded-lg bg-slate-900 dark:bg-blue-600 text-white text-sm font-semibold hover:bg-blue-600 dark:hover:bg-blue-500 transition-all shadow-sm"
              >
                View My Work
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={() => setResumeOpen(true)}
                className="inline-flex items-center gap-2.5 px-6 py-3 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-slate-100 text-sm font-semibold hover:border-slate-300 dark:hover:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 transition-all shadow-sm"
              >
                Download Resume
                <Download className="w-4 h-4 text-slate-600 dark:text-slate-400" />
              </button>
            </div>
          </div>

          {/* Right Portrait Column */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <div className="relative w-full max-w-[360px] sm:max-w-[400px]">
              <div className="relative rounded-[2rem] bg-gradient-to-br from-blue-100/90 via-sky-50 to-indigo-100/90 dark:from-blue-950/60 dark:via-slate-900 dark:to-indigo-950/60 border border-blue-200/60 dark:border-blue-900/50 p-4 sm:p-5 shadow-card">
                <div className="rounded-[1.5rem] overflow-hidden bg-white dark:bg-slate-900 shadow-sm aspect-[4/4.3]">
                  <img
                    src="/pro.png"
                    alt="Mohammad Asif — Full Stack Software Engineer"
                    className="w-full h-full object-cover object-top"
                  />
                </div>

                {/* Floating Code Badge */}
                <div className="absolute -right-3 top-1/3 -translate-y-1/2 w-12 h-12 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 shadow-lg flex items-center justify-center text-blue-600 dark:text-blue-400">
                  <Code2 className="w-5 h-5" />
                </div>

                {/* Floating Status Badge */}
                <div className="absolute -bottom-3 left-6 px-3.5 py-1.5 rounded-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 shadow-md flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                  <span className="text-xs font-semibold text-slate-700 dark:text-slate-200">
                    Building at Pickwatch
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom 4-Column Credibility Strip */}
        <div className="mt-12 pt-8 border-t border-slate-200/80 dark:border-slate-800/80 grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {heroHighlights.map((item) => {
            const Icon = HIGHLIGHT_ICONS[item.iconName];
            return (
              <div key={item.id} className="flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm flex items-center justify-center text-slate-600 dark:text-blue-400 shrink-0">
                  <Icon className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-base sm:text-lg font-bold text-slate-900 dark:text-white leading-tight">
                    {item.title}
                  </p>
                  <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-0.5">
                    {item.subtitle}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />
    </section>
  );
}
