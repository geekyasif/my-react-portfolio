import React, { useState } from "react";
import { Briefcase, ChevronDown, ChevronUp, GraduationCap } from "lucide-react";
import { profileData } from "../../data/profileData";
import { SectionHeader } from "../common/SectionHeader";

export function ExperienceSection() {
  const [showAllExperience, setShowAllExperience] = useState(false);

  const visibleExperience = showAllExperience
    ? profileData.experience
    : profileData.experience.slice(0, 3);

  const collegeAcademics = profileData.academics.slice(0, 2);

  return (
    <section
      id="experience"
      className="py-16 sm:py-20 bg-[#F8FAFC] dark:bg-slate-950 border-b border-slate-200/80 dark:border-slate-800/80 transition-colors duration-200"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          kicker="Experience"
          title="Professional Journey"
          description="My work experience, key contributions and academic foundation across full-stack web and mobile engineering."
        />

        {/* Vertical Timeline */}
        <div className="relative pl-6 sm:pl-10 space-y-6 before:content-[''] before:absolute before:left-[11px] sm:before:left-[19px] before:top-3 before:bottom-3 before:w-px before:bg-slate-200 dark:before:bg-slate-800">
          {visibleExperience.map((exp, index) => (
            <div key={exp.id} className="relative">
              <span
                className={`absolute -left-6 sm:-left-10 top-6 w-6 h-6 sm:w-8 sm:h-8 rounded-full border-4 border-[#F8FAFC] dark:border-slate-950 flex items-center justify-center shadow-sm ${
                  index === 0
                    ? "bg-blue-600 text-white"
                    : "bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 ring-1 ring-slate-200 dark:ring-slate-700"
                }`}
              >
                <Briefcase className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
              </span>

              <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/90 dark:border-slate-800 p-5 sm:p-6 shadow-card hover:border-slate-300 dark:hover:border-slate-700 transition-colors">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="flex items-center gap-3.5">
                    <div className="w-11 h-11 rounded-xl bg-slate-900 dark:bg-blue-600 text-white font-bold text-base flex items-center justify-center shrink-0">
                      {exp.company.charAt(0)}
                    </div>
                    <div>
                      <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white">
                        {exp.company}{" "}
                        <span className="font-normal text-slate-400 dark:text-slate-600">
                          •
                        </span>{" "}
                        <span className="font-semibold text-slate-700 dark:text-slate-300">
                          {exp.role}
                        </span>
                      </h3>
                      <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
                        {exp.employment_type} • {exp.location}
                      </p>
                    </div>
                  </div>

                  <span className="self-start sm:self-center px-3 py-1 rounded-full bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-300 whitespace-nowrap">
                    {exp.duration}
                  </span>
                </div>

                <ul className="mt-4 space-y-2">
                  {exp.responsibilities.map((item, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2.5 text-sm text-slate-600 dark:text-slate-400 leading-relaxed"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-blue-600 dark:bg-blue-400 mt-2 shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                {exp.skills.length > 0 && (
                  <div className="mt-4 pt-4 border-t border-slate-100 dark:border-slate-800 flex flex-wrap gap-1.5">
                    {exp.skills.map((skill) => (
                      <span
                        key={skill}
                        className="px-2.5 py-1 rounded-md bg-slate-50 dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700 text-xs font-medium text-slate-700 dark:text-slate-300"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </div>
          ))}

          {profileData.experience.length > 3 && (
            <div className="relative pl-1">
              <button
                type="button"
                onClick={() => setShowAllExperience((prev) => !prev)}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs font-semibold text-slate-700 dark:text-slate-300 hover:border-slate-300 dark:hover:border-slate-700 hover:text-slate-900 dark:hover:text-white shadow-sm transition-colors"
              >
                {showAllExperience ? (
                  <>
                    Show fewer roles <ChevronUp className="w-3.5 h-3.5" />
                  </>
                ) : (
                  <>
                    Show {profileData.experience.length - 3} earlier roles{" "}
                    <ChevronDown className="w-3.5 h-3.5" />
                  </>
                )}
              </button>
            </div>
          )}

          {collegeAcademics.map((edu) => (
            <div key={edu.id} className="relative">
              <span className="absolute -left-6 sm:-left-10 top-6 w-6 h-6 sm:w-8 sm:h-8 rounded-full border-4 border-[#F8FAFC] dark:border-slate-950 bg-blue-50 dark:bg-blue-950 text-blue-600 dark:text-blue-400 ring-1 ring-blue-200 dark:ring-blue-800 flex items-center justify-center shadow-sm">
                <GraduationCap className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
              </span>

              <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/90 dark:border-slate-800 p-5 sm:p-6 shadow-card">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="flex items-center gap-3.5">
                    <div className="w-11 h-11 rounded-xl bg-blue-50 dark:bg-blue-950/70 border border-blue-100 dark:border-blue-900/70 text-blue-600 dark:text-blue-400 flex items-center justify-center shrink-0">
                      <GraduationCap className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white">
                        {edu.university.replace("Univeristy", "University")}{" "}
                        <span className="font-normal text-slate-400 dark:text-slate-600">
                          •
                        </span>{" "}
                        <span className="font-semibold text-slate-700 dark:text-slate-300">
                          {edu.branch}
                        </span>
                      </h3>
                      <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-0.5">
                        CGPA: {edu.grade} / 10 &nbsp;|&nbsp; {edu.address}
                      </p>
                    </div>
                  </div>

                  <span className="self-start sm:self-center px-3 py-1 rounded-full bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-300 whitespace-nowrap">
                    {edu.session}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
