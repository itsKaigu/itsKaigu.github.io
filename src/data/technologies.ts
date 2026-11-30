import type { TechGroup } from '../types/portfolio';

/**
 * TECHNOLOGIES & TOOLS
 * -------------------------------------------------------------------------
 * Organised into three focused categories displayed beside About Me.
 * Icons are mapped by `id` in `src/components/shared/TechIcons.tsx`.
 */
export const techGroups: TechGroup[] = [
  {
    id: 'frontend-mobile',
    label: 'Frontend & Mobile',
    items: [
      { id: 'react', name: 'React.js' },
      { id: 'javascript', name: 'JavaScript' },
      { id: 'html', name: 'HTML' },
      { id: 'css', name: 'CSS' },
      { id: 'flutter', name: 'Flutter' },
      { id: 'dart', name: 'Dart' },
    ],
  },
  {
    id: 'backend-databases',
    label: 'Backend & Databases',
    items: [
      { id: 'python', name: 'Python' },
      { id: 'fastapi', name: 'FastAPI' },
      { id: 'flask', name: 'Flask' },
      { id: 'nodejs', name: 'Node.js' },
      { id: 'postgresql', name: 'PostgreSQL' },
      { id: 'mysql', name: 'MySQL' },
      { id: 'firebase', name: 'Firebase' },
    ],
  },
  {
    id: 'tools-design',
    label: 'Tools & Design',
    items: [
      { id: 'git', name: 'Git' },
      { id: 'docker', name: 'Docker' },
      { id: 'postman', name: 'Postman' },
      { id: 'figma', name: 'Figma' },
      { id: 'blender', name: 'Blender' },
    ],
  },
];
