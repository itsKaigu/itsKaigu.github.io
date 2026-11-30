import type { DesignWorkItem } from '../types/portfolio';

/**
 * MY DESIGNS — INTERACTIVE GALLERY ENTRIES
 * -------------------------------------------------------------------------
 * Save thumbnails and full-size screen previews in `public/assets/designs/`
 * and reference them using `./assets/designs/<filename>`.
 *
 * Each card opens a full-size preview modal in the portfolio rather than
 * redirecting away immediately. Add multiple images to `previewImages` to
 * enable Previous/Next slide controls and thumbnail switching inside the modal.
 */
export const designs: DesignWorkItem[] = [
  {
    id: 'glycosnap-website-design',
    title: 'GlycoSnap Website',
    description:
      'A responsive website showcasing GlycoSnap, a computer vision-powered food recognition and glycemic load estimation application.',
    thumbnail: './assets/designs/glycosnap-website.png',
    previewImages: ['./assets/designs/glycosnap-website.png'],
    imageAlt: 'Screenshot of the GlycoSnap responsive website homepage',
    tags: ['UI Design', 'Web Design', 'Responsive Design'],
    tools: ['Figma', 'Web UI'],
    isPlaceholderImage: false,
    links: {
      websiteUrl: 'https://glycosnap.jhubafrica.com/',
    },
  },
  {
    id: 'gaming-ecommerce-app',
    title: 'Gaming e-commerce App',
    description:
      'Mobile & web wireframes, interactive prototypes, and component systems designed in Figma.',
    // Replace with your real cover & screens in public/assets/designs/
    thumbnail: './assets/designs/figma-placeholder.jpg',
    previewImages: [],
    imageAlt: 'Placeholder preview of Gaming e-commerce App Figma design screens',
    tags: ['UI/UX', 'Figma', 'Prototyping'],
    tools: ['Figma'],
    isPlaceholderImage: true,
    links: {
      // Replace with your specific Figma file link
      figmaUrl: 'https://www.figma.com/',
      behanceUrl: 'https://www.behance.net/annkaigu',
    },
  },
  {
    id: 'gems-app',
    title: 'GEMS App',
    description:
      'Mobile & web wireframes, interactive prototypes, and component systems designed in Figma.',
    // Replace with your real cover & screens in public/assets/designs/
    thumbnail: './assets/designs/figma-placeholder.jpg',
    previewImages: [],
    imageAlt: 'Placeholder preview of GEMS App Figma design screens',
    tags: ['UI/UX', 'Figma', 'Prototyping'],
    tools: ['Figma'],
    isPlaceholderImage: true,
    links: {
      // Replace with your specific Figma file link
      figmaUrl: 'https://www.figma.com/',
      behanceUrl: 'https://www.behance.net/annkaigu',
    },
  },
];
