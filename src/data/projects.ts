import type { DevelopmentProjectItem } from '../types/portfolio';

/**
 * MY PROJECTS — SOFTWARE DEVELOPMENT SHOWCASE
 * -------------------------------------------------------------------------
 * Save project covers and screenshots in `public/assets/projects/` and
 * optional video demos in `public/assets/videos/`.
 */
export const projects: DevelopmentProjectItem[] = [
  {
    id: 'glycosnap',
    title: 'GlycoSnap',
    description:
      'A cross-platform application that uses computer vision to identify food from images and estimate its glycemic load.',
    thumbnail: './assets/projects/glycosnap-food-scan.png',
    screenshots: [
      './assets/projects/glycosnap-food-scan.png',
      './assets/projects/glycosnap-home.png',
    ],
    imageAlt:
      'GlycoSnap mobile app screenshots showing food glycemic load scanning and home dashboard',
    techStack: [
      'Flutter',
      'Python',
      'FastAPI',
      'YOLOv8',
      'Supabase',
      'Scikit-learn',
    ],
    links: {
      liveWebsiteUrl: 'https://glycosnap.jhubafrica.com/',
      githubUrl: 'https://github.com/kaigu11',
      videoDemoUrl: './assets/videos/glycosnap-demo.mp4',
    },
  },
];
