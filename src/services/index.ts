import axios from "axios";
import {
  curatedCoreProjects,
  fallbackProjects,
  profileData,
  projectEnrichmentMap,
} from "../data/profileData";
import { IProject, IUser, ProjectCategory } from "../typescript/UserInterfaces";

const CMS_BASE =
  "https://raw.githubusercontent.com/geekyasif/geekyasif-cms/refs/heads/main";

function normalizeExternalUrl(url?: string): string {
  if (!url) return "";
  const trimmed = url.trim();
  if (!trimmed) return "";
  if (/^https?:\/\//i.test(trimmed)) return trimmed;
  return `https://${trimmed}`;
}

function normalizeImageUrl(url?: string): string {
  if (!url) return "";
  const trimmed = url.trim();
  if (!trimmed) return "";
  if (/^https?:\/\//i.test(trimmed) || trimmed.startsWith("/")) {
    return trimmed;
  }
  return `/${trimmed}`;
}

function inferCategories(project: IProject): ProjectCategory[] {
  const enriched = projectEnrichmentMap[project.slug];
  if (enriched?.categories?.length) return enriched.categories;
  if (project.categories?.length) return project.categories;
  if (project.category) return [project.category];
  return ["GitHub"];
}

export function normalizeProject(raw: IProject): IProject {
  const enriched = projectEnrichmentMap[raw.slug];
  const categories = inferCategories(raw);

  return {
    ...raw,
    title: enriched?.title || raw.title,
    description:
      enriched?.description ||
      raw.description?.trim() ||
      `${raw.title} built with ${(raw.tags || []).slice(0, 3).join(", ")}.`,
    liveUrl: normalizeExternalUrl(enriched?.liveUrl ?? raw.liveUrl),
    playStoreUrl: normalizeExternalUrl(raw.playStoreUrl),
    codeUrl: normalizeExternalUrl(
      enriched?.codeUrl !== undefined ? enriched.codeUrl : raw.codeUrl
    ),
    imageUrl: normalizeImageUrl(raw.imageUrl),
    tags: enriched?.tags || raw.tags || [],
    categories,
    category: categories[0],
    scopeLabel: enriched?.scopeLabel || raw.scopeLabel || categories[0],
    role:
      enriched?.role ||
      raw.role ||
      "Full Stack Development, UI engineering, API integration, and deployment.",
    featured: enriched?.featured ?? raw.featured ?? false,
  };
}

function mergeProjectsWithCurated(cmsList: IProject[]): IProject[] {
  const cmsBySlug = new Map(cmsList.map((item) => [item.slug, item]));

  const curatedMerged = curatedCoreProjects.map((core) => {
    const cmsMatch = cmsBySlug.get(core.slug);
    return normalizeProject({
      ...cmsMatch,
      ...core,
      imageUrl: cmsMatch?.imageUrl || core.imageUrl,
    });
  });

  const curatedSlugs = new Set(curatedCoreProjects.map((p) => p.slug));
  const remainingCms = cmsList
    .filter((p) => !curatedSlugs.has(p.slug))
    .map(normalizeProject);

  return [...curatedMerged, ...remainingCms];
}

export const fetchProjects = async (): Promise<IProject[]> => {
  try {
    const { data } = await axios.get<IProject[]>(
      `${CMS_BASE}/projects/index.json`,
      { timeout: 6000 }
    );
    if (Array.isArray(data) && data.length > 0) {
      return mergeProjectsWithCurated(data);
    }
    return mergeProjectsWithCurated(fallbackProjects);
  } catch {
    return mergeProjectsWithCurated(fallbackProjects);
  }
};

export const fetchProjectDetails = async (slug: string): Promise<string> => {
  const core = curatedCoreProjects.find((p) => p.slug === slug);
  try {
    const { data } = await axios.get<string>(
      `${CMS_BASE}/projects/${slug}.md`,
      { timeout: 6000 }
    );
    if (core?.overviewMarkdown && slug === "pharmnex") {
      return core.overviewMarkdown;
    }
    return data;
  } catch {
    if (core?.overviewMarkdown) {
      return core.overviewMarkdown;
    }
    throw new Error(`Project details not found for ${slug}`);
  }
};

export const fetchProfile = async (): Promise<IUser> => {
  return profileData;
};
