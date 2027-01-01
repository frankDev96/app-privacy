export type PrivacyApp = {
  slug: string;
  name: string;
  summary: string;
  effectiveDate: string;
  icon: string;
};

export const apps: PrivacyApp[] = [
  {
    slug: "hydrofit",
    name: "HydroFit.do",
    summary: "Offline-first, privacy-centric hydration companion.",
    effectiveDate: "September 26, 2026",
    icon: "/icons/hydrofit.png",
  },
  {
    slug: "helpescapearrow",
    name: "Help Escape Arrow",
    summary: "Android puzzle game.",
    effectiveDate: "1 November 2026",
    icon: "/icons/help-escape-arrow.webp",
  },
  {
    slug: "nutstackworkshopsort",
    name: "Nut Stack Workshop Sort",
    summary: "3D hex nut sorting workshop puzzle.",
    effectiveDate: "26 December 2026",
    icon: "/icons/nut-stack-workshop-sort.png",
  },
  {
    slug: "marblesort",
    name: "Marble Sort",
    summary: "A glossy, tactile color-sorting puzzle game.",
    effectiveDate: "30 December 2026",
    icon: "/icons/marble-sort.png",
  },
  {
    slug: "castleburners",
    name: "Castle Burners",
    summary:
      "A 2D physics-based, turn-based artillery and castle destruction game.",
    effectiveDate: "1 January 2027",
    icon: "/icons/castle-burners.png",
  },
];

export function getApp(slug: string): PrivacyApp | undefined {
  return apps.find((app) => app.slug === slug);
}
