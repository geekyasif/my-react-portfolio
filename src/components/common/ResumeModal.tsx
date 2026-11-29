import React from "react";
import {
  Briefcase,
  Download,
  ExternalLink,
  Mail,
  MapPin,
  Printer,
  X,
} from "lucide-react";
import { profileData } from "../../data/profileData";

interface ResumeModalProps {
  open: boolean;
  onClose: () => void;
}

export function ResumeModal({ open, onClose }: ResumeModalProps) {
  if (!open) return null;

  const { personal_details, experience, academics, skills, certifications } =
    profileData;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 dark:bg-black/75 backdrop-blur-sm p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Resume Preview"
    >
      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-2xl max-w-3xl w-full max-h-[88vh] flex flex-col overflow-hidden">
        {/* Modal Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950">
          <div>
            <h3 className="text-base font-bold text-slate-900 dark:text-white">
              {personal_details.first_name} {personal_details.last_name} — Resume
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Save as PDF via Print or view full experience below
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-900 dark:bg-blue-600 text-white text-xs font-semibold hover:bg-blue-600 dark:hover:bg-blue-500 transition-colors"
            >
              <Printer className="w-3.5 h-3.5" />
              Print / Save PDF
            </button>
            <button
              type="button"
              onClick={onClose}
              className="p-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-white dark:hover:bg-slate-800"
              aria-label="Close resume modal"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Printable Resume Body */}
        <div className="p-6 sm:p-8 overflow-y-auto space-y-6 text-sm text-slate-700 dark:text-slate-300">
          <div className="border-b border-slate-200 dark:border-slate-800 pb-4">
            <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white">
              {personal_details.first_name} {personal_details.last_name}
            </h2>
            <p className="text-blue-600 dark:text-blue-400 font-semibold mt-0.5">
              Full Stack Software Engineer &amp; Product Builder
            </p>
            <div className="flex flex-wrap gap-4 mt-3 text-xs text-slate-600 dark:text-slate-400">
              <span className="inline-flex items-center gap-1">
                <Mail className="w-3.5 h-3.5 text-slate-400" />
                {personal_details.email}
              </span>
              <span className="inline-flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5 text-slate-400" />
                Uttar Pradesh, {personal_details.address}
              </span>
              <a
                href={profileData.social_links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-blue-600 dark:text-blue-400 hover:underline"
              >
                GitHub <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
              Summary
            </h4>
            <p className="leading-relaxed">{personal_details.about_me}</p>
          </div>

          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">
              Work Experience
            </h4>
            <div className="space-y-4">
              {experience.map((exp) => (
                <div
                  key={exp.id}
                  className="border-l-2 border-blue-200 dark:border-blue-800 pl-4"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="font-bold text-slate-900 dark:text-white">
                      {exp.role} ·{" "}
                      <span className="text-blue-600 dark:text-blue-400">
                        {exp.company}
                      </span>
                    </p>
                    <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                      {exp.duration}
                    </span>
                  </div>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mb-1.5">
                    {exp.employment_type} • {exp.location}
                  </p>
                  <ul className="list-disc pl-4 space-y-1 text-xs text-slate-600 dark:text-slate-300">
                    {exp.responsibilities.map((r, i) => (
                      <li key={i}>{r}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
                Education
              </h4>
              <div className="space-y-2">
                {academics.slice(0, 2).map((edu) => (
                  <div key={edu.id}>
                    <p className="font-semibold text-slate-900 dark:text-white text-xs">
                      {edu.branch}
                    </p>
                    <p className="text-xs text-slate-600 dark:text-slate-400">
                      {edu.university} ({edu.session}) — CGPA {edu.grade}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
                Core Skills
              </h4>
              <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                {[
                  ...skills.languages,
                  ...skills.frontend.slice(0, 6),
                  ...skills.backend,
                ].join(" · ")}
              </p>
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mt-4 mb-1.5">
                Certifications
              </h4>
              <ul className="space-y-1 text-xs text-slate-600 dark:text-slate-400">
                {certifications.slice(0, 3).map((cert) => (
                  <li key={cert.id} className="flex items-start gap-1.5">
                    <Briefcase className="w-3 h-3 text-blue-600 dark:text-blue-400 mt-0.5 shrink-0" />
                    <span>
                      {cert.title} ({cert.date_issued})
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="px-6 py-3 border-t border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
          <span>Tip: Use Print → Save as PDF for an offline copy</span>
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-1 font-semibold text-blue-600 dark:text-blue-400 hover:underline"
          >
            <Download className="w-3.5 h-3.5" />
            Save PDF
          </button>
        </div>
      </div>
    </div>
  );
}
