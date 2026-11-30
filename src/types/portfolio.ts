export type TechIconId =
  | 'react'
  | 'javascript'
  | 'html'
  | 'css'
  | 'flutter'
  | 'dart'
  | 'python'
  | 'fastapi'
  | 'flask'
  | 'nodejs'
  | 'postgresql'
  | 'mysql'
  | 'firebase'
  | 'git'
  | 'docker'
  | 'postman'
  | 'figma'
  | 'blender';

export interface TechItem {
  id: TechIconId;
  name: string;
}

export interface TechGroup {
  id: string;
  label: string;
  items: TechItem[];
}

export interface DesignLinks {
  /** Direct Figma file URL for this specific design */
  figmaUrl?: string;
  /** Optional Behance case study link */
  behanceUrl?: string;
  /** Optional hosted website URL if showcasing a live web design */
  websiteUrl?: string;
}

export interface DesignWorkItem {
  /** Unique identifier (used for React keys and deep linking) */
  id: string;
  title: string;
  description: string;
  /** Cover thumbnail path (e.g. './assets/designs/my-design-cover.png') */
  thumbnail: string;
  /** Full-size screen/frame paths inspected inside the gallery lightbox */
  previewImages: string[];
  imageAlt: string;
  tags: string[];
  tools?: string[];
  /** Set to true when using the generic Figma placeholder cover */
  isPlaceholderImage?: boolean;
  links: DesignLinks;
}

export interface ProjectLinks {
  /** GitHub repository URL */
  githubUrl?: string;
  /** Live hosted website or web app URL */
  liveWebsiteUrl?: string;
  /**
   * Video demonstration URL — supports local files in public/assets/videos/
   * (e.g. './assets/videos/my-demo.mp4') or external links (YouTube/Loom).
   * Leave empty ('') or omit to hide the "Watch Demo" button.
   */
  videoDemoUrl?: string;
}

export interface DevelopmentProjectItem {
  /** Unique identifier */
  id: string;
  title: string;
  description: string;
  /** Primary cover image path (e.g. './assets/projects/my-project-cover.png') */
  thumbnail: string;
  /** Optional additional screenshots displayed alongside the cover */
  screenshots?: string[];
  imageAlt: string;
  /** Technologies used to build the project */
  techStack: string[];
  links: ProjectLinks;
}

export interface PortfolioProfile {
  fullName: string;
  brandWordmark: string;
  cornerTitleLine1: string;
  cornerTitleLine2: string;
  portfolioYearLabel: string;
  aboutText: string;
  aboutSignOff: string;
  contactHeading: string;
  contactInvitation: string;
  email: string;
  githubPagesUrl: string;
  /** Relative path to downloadable CV inside public/assets/documents/ */
  cvPdfPath: string;
  /** Filename suggested to visitors when downloading the CV */
  cvFileName: string;
  /** Optional legacy portrait path */
  portraitImageUrl?: string;
  portraitAlt?: string;
  /** Relative path to hero banner portrait image */
  heroPortraitImageUrl: string;
  heroPortraitAlt: string;
  socials: {
    linkedin: string;
    linkedinHandle: string;
    behance: string;
    behanceHandle: string;
    github: string;
    githubHandle: string;
  };
}

export interface PortfolioData {
  profile: PortfolioProfile;
  techGroups: TechGroup[];
  designs: DesignWorkItem[];
  projects: DevelopmentProjectItem[];
}
