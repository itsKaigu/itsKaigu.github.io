import { useState } from 'react';
import { Code2, ExternalLink, Play } from 'lucide-react';
import type { DevelopmentProjectItem } from '../../types/portfolio';
import {
  hasNonEmptyUrl,
  isLocalVideoAsset,
  resolveProjectImages,
} from '../../utils/portfolioLogic';
import { HorizontalCarousel } from '../shared/HorizontalCarousel';
import { PanelCornerWave, SparkleStar } from '../shared/PanelDecorations';
import { GitHubIcon } from '../shared/SocialIcons';

interface ProjectsSectionProps {
  projects: DevelopmentProjectItem[];
  onSelectProject: (project: DevelopmentProjectItem) => void;
  onWatchDemo: (project: DevelopmentProjectItem) => void;
}

export function ProjectVisual({
  project,
}: {
  project: DevelopmentProjectItem;
}) {
  const [failed, setFailed] = useState(false);
  const images = resolveProjectImages(project);

  if (images.length > 1 && !failed) {
    return (
      <div className="flex h-full w-full items-center justify-center gap-3 bg-gradient-to-br from-[#ede3fa] via-[#f4e9f9] to-[#fae8f2] px-4 py-3.5 sm:gap-4 sm:px-5 sm:py-4">
        {images.map((imgUrl, index) => (
          <div
            key={`${imgUrl}-${index}`}
            className="flex h-full max-h-[240px] items-center justify-center overflow-hidden rounded-[18px] border-[3px] border-[#221346]/85 bg-white shadow-md transition-transform duration-300 ease-out group-hover:scale-[1.03]"
          >
            <img
              src={imgUrl}
              alt={`${project.title} screen ${index + 1}`}
              referrerPolicy="no-referrer"
              onError={() => setFailed(true)}
              className="h-full w-auto max-w-full object-contain"
            />
          </div>
        ))}
      </div>
    );
  }

  const coverSrc = images[0];

  if (!coverSrc || failed) {
    return (
      <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#f1e8fc] to-[#fdeef6] p-4 text-center">
        <Code2 className="h-6 w-6 text-[var(--accent)]" aria-hidden="true" />
        <p className="mt-2 font-display text-sm font-bold text-[var(--ink-primary)]">
          {project.title}
        </p>
      </div>
    );
  }

  return (
    <img
      src={coverSrc}
      alt={project.imageAlt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className="h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
    />
  );
}

export function ProjectsSection({
  projects,
  onSelectProject,
  onWatchDemo,
}: ProjectsSectionProps) {
  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="portfolio-panel flex h-full flex-col justify-between p-7 sm:p-9"
    >
      <PanelCornerWave position="bottom-right" />

      <div className="relative z-10 flex h-full flex-col">
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <h2
              id="projects-heading"
              className="text-2xl font-extrabold tracking-tight text-[var(--ink-primary)] sm:text-[1.75rem]"
            >
              My Projects
            </h2>
            <span
              aria-hidden="true"
              className="hidden h-px w-10 bg-[var(--ink-primary)]/30 sm:inline-block"
            />
          </div>
          <SparkleStar className="h-4 w-4 text-[var(--accent)]" />
        </div>

        {/* Horizontally Scrollable Software Projects Carousel */}
        <HorizontalCarousel label="My Projects" testId="projects-carousel">
          {projects.map((project) => {
            const hasVideo = hasNonEmptyUrl(project.links.videoDemoUrl);
            const localVideo = isLocalVideoAsset(project.links.videoDemoUrl);

            return (
              <article
                key={project.id}
                className="group flex w-[290px] shrink-0 snap-start flex-col overflow-hidden rounded-xl border border-[var(--border-soft)] bg-white/92 shadow-xs transition-shadow hover:shadow-md sm:w-[460px] md:w-[680px] md:flex-row lg:w-[740px]"
              >
                <button
                  type="button"
                  onClick={() => onSelectProject(project)}
                  aria-label={`View details for ${project.title}`}
                  className="block aspect-[16/9.5] w-full shrink-0 overflow-hidden bg-[var(--panel-tint)] text-left focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[var(--accent)] md:aspect-auto md:min-h-[250px] md:w-[50%]"
                >
                  <ProjectVisual project={project} />
                </button>

                <div className="flex flex-1 flex-col justify-between">
                  <div className="px-4 pt-4 pb-3 sm:px-5 sm:pt-5">
                    <h3 className="text-lg font-bold text-[var(--ink-primary)] sm:text-xl">
                      <button
                        type="button"
                        onClick={() => onSelectProject(project)}
                        className="text-left transition-colors hover:text-[var(--accent)]"
                      >
                        {project.title}
                      </button>
                    </h3>

                    <p className="mt-1.5 text-xs leading-relaxed text-[var(--ink-secondary)] sm:text-[13.5px]">
                      {project.description}
                    </p>

                    {/* Compact Technology Stack Tags */}
                    <ul
                      aria-label={`${project.title} technology stack`}
                      className="mt-3.5 flex flex-wrap gap-1.5"
                    >
                      {project.techStack.map((tech) => (
                        <li
                          key={tech}
                          className="rounded-md border border-[var(--border-soft)] bg-[var(--panel-tint)]/75 px-2.5 py-0.5 text-[11px] font-semibold text-[var(--ink-primary)]"
                        >
                          {tech}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Project Actions: Live Website, GitHub, and Conditional Watch Demo */}
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-[var(--border-soft)]/80 px-4 py-3 text-xs font-semibold sm:px-5">
                    {hasNonEmptyUrl(project.links.liveWebsiteUrl) && (
                      <a
                        href={project.links.liveWebsiteUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-[var(--accent)] transition-colors hover:text-[var(--accent-deep)]"
                      >
                        <span>Live Website</span>
                        <ExternalLink className="h-3 w-3" aria-hidden="true" />
                      </a>
                    )}

                    {hasNonEmptyUrl(project.links.githubUrl) && (
                      <a
                        href={project.links.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-[var(--ink-primary)] transition-colors hover:text-[var(--accent)]"
                      >
                        <GitHubIcon className="h-3.5 w-3.5" />
                        <span>GitHub</span>
                      </a>
                    )}

                    {hasVideo &&
                      (localVideo ? (
                        <button
                          type="button"
                          onClick={() => onWatchDemo(project)}
                          className="inline-flex cursor-pointer items-center gap-1.5 text-[var(--accent-blush-deep)] transition-colors hover:text-[var(--accent-deep)]"
                        >
                          <Play
                            className="h-3 w-3 fill-current"
                            aria-hidden="true"
                          />
                          <span>Watch Demo</span>
                        </button>
                      ) : (
                        <a
                          href={project.links.videoDemoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-[var(--accent-blush-deep)] transition-colors hover:text-[var(--accent-deep)]"
                        >
                          <Play
                            className="h-3 w-3 fill-current"
                            aria-hidden="true"
                          />
                          <span>Watch Demo</span>
                        </a>
                      ))}
                  </div>
                </div>
              </article>
            );
          })}
        </HorizontalCarousel>
      </div>
    </section>
  );
}
