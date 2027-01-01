import {
  portfolioConfig,
  type CertificationItem,
  type ExperienceItem,
  type Lang,
  type MetricItem,
  type ProjectItem,
  type TestimonialItem,
} from './config';

export type { CertificationItem, ExperienceItem, Lang, MetricItem, ProjectItem, TestimonialItem };

/** El proyecto con sus textos en el idioma pedido; lo que no se traduce queda igual. */
export function localizeProject(project: ProjectItem, lang: Lang): ProjectItem {
  if (lang !== 'en') return project;
  return { ...project, ...project.en };
}

const mergeUniqueSkills = (primary: readonly string[], projectTags: string[]) => {
  const seen = new Set<string>();
  const merged: string[] = [];

  for (const raw of [...primary, ...projectTags]) {
    const normalized = raw.trim().toLowerCase();
    if (!normalized || seen.has(normalized)) continue;
    if (normalized === 'tailwind' && seen.has('tailwind css')) continue;
    seen.add(normalized);
    merged.push(raw.trim());
  }

  return merged;
};

const projectTags = portfolioConfig.projects.flatMap((project) => project.tags ?? []);

const resolvedProfile = {
  ...portfolioConfig.profile,
  skills: mergeUniqueSkills(portfolioConfig.extraSkills, projectTags),
  certifications: portfolioConfig.certifications,
} as const;

export function getPortfolioData(lang: Lang = 'es') {
  return {
    profile: resolvedProfile,
    ...portfolioConfig.content[lang],
  };
}
