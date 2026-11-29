import React from "react";
import {
  CloudCog,
  Code2,
  GitBranch,
  Layers,
  PlugZap,
  Smartphone,
} from "lucide-react";
import { servicesList } from "../../data/profileData";
import { SectionHeader } from "../common/SectionHeader";

const SERVICE_ICONS = {
  code: Code2,
  smartphone: Smartphone,
  layers: Layers,
  gitbranch: GitBranch,
  plug: PlugZap,
  cloud: CloudCog,
};

export function ServicesSection() {
  return (
    <section
      id="services"
      className="py-16 sm:py-20 bg-[#F8FAFC] dark:bg-slate-950 border-b border-slate-200/80 dark:border-slate-800/80 transition-colors duration-200"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          kicker="Services"
          title="What I Can Help You Build"
          description="From product development to technical consultation, I help turn ideas into real, reliable and scalable solutions."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {servicesList.map((service) => {
            const Icon = SERVICE_ICONS[service.iconName];
            return (
              <div
                key={service.id}
                className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/90 dark:border-slate-800 p-6 shadow-card hover:shadow-card-hover hover:border-blue-200 dark:hover:border-blue-800 transition-all duration-300"
              >
                <div className="w-11 h-11 rounded-xl bg-blue-50 dark:bg-blue-950/70 border border-blue-100 dark:border-blue-900/70 flex items-center justify-center text-blue-600 dark:text-blue-400 mb-5">
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                  {service.title}
                </h3>
                <p className="mt-2 text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                  {service.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
