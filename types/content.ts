export interface NavigationItem {
  label: string;
  href: `/${string}` | "/";
  description: string;
}

export interface PageIntroduction {
  eyebrow: string;
  title: string;
  description: string;
}

export interface AccessCallToAction {
  label: string;
  href: string;
  title: string;
  description: string;
  isPlaceholder: boolean;
}

export interface EditorialChapter {
  number: string;
  eyebrow: string;
  title: string;
  paragraphs: readonly string[];
}

export interface EditorialPrinciple {
  number: string;
  title: string;
  description: string;
}

export interface EditorialRoadmapItem {
  stage: string;
  title: string;
  description: string;
}

export interface WhyThisContent {
  isPlaceholder: true;
  thesis: string;
  thesisAttribution: string;
  narrativeEyebrow: string;
  narrativeTitle: string;
  narrativeDescription: string;
  chapters: readonly EditorialChapter[];
  principlesEyebrow: string;
  principlesTitle: string;
  principlesDescription: string;
  principles: readonly EditorialPrinciple[];
  roadmapEyebrow: string;
  roadmapTitle: string;
  roadmapDescription: string;
  roadmap: readonly EditorialRoadmapItem[];
  ctaEyebrow: string;
  ctaTitle: string;
  ctaDescription: string;
}
