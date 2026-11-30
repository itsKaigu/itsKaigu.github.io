import type { PortfolioData } from '../types/portfolio';
import { designs } from './designs';
import { profile } from './profile';
import { projects } from './projects';
import { techGroups } from './technologies';

export { designs, profile, projects, techGroups };

export const portfolioData: PortfolioData = {
  profile,
  techGroups,
  designs,
  projects,
};
