import { useEffect, useRef, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Image as ImageIcon,
  Play,
  X,
} from 'lucide-react';
import type {
  DesignWorkItem,
  DevelopmentProjectItem,
} from '../../types/portfolio';
import {
  deduplicateDesignTags,
  getNextGalleryIndex,
  hasNonEmptyUrl,
  isLocalVideoAsset,
  resolveDesignGalleryImages,
} from '../../utils/portfolioLogic';
import { DesignVisual } from '../sections/DesignsSection';
import { ProjectVisual } from '../sections/ProjectsSection';
import { GitHubIcon } from './SocialIcons';

export type ModalSelection =
  | { kind: 'design'; item: DesignWorkItem }
  | { kind: 'project'; item: DevelopmentProjectItem; startInVideo?: boolean }
  | null;

interface DetailModalProps {
  selection: ModalSelection;
  onClose: () => void;
}

export function DetailModal({ selection, onClose }: DetailModalProps) {
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const [showingVideo, setShowingVideo] = useState(false);
  const [activeSlideIndex, setActiveSlideIndex] = useState(0);

  const designImages =
    selection?.kind === 'design'
      ? resolveDesignGalleryImages(selection.item)
      : [];

  useEffect(() => {
    setShowingVideo(
      Boolean(selection?.kind === 'project' && selection.startInVideo)
    );
    setActiveSlideIndex(0);
  }, [selection]);

  useEffect(() => {
    if (!selection) return;

    closeButtonRef.current?.focus();
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      } else if (
        selection.kind === 'design' &&
        designImages.length > 1 &&
        event.key === 'ArrowRight'
      ) {
        setActiveSlideIndex((prev) =>
          getNextGalleryIndex(prev, designImages.length, 'next')
        );
      } else if (
        selection.kind === 'design' &&
        designImages.length > 1 &&
        event.key === 'ArrowLeft'
      ) {
        setActiveSlideIndex((prev) =>
          getNextGalleryIndex(prev, designImages.length, 'prev')
        );
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [selection, designImages.length, onClose]);

  if (!selection) {
    return null;
  }

  const isDesign = selection.kind === 'design';
  const isProject = selection.kind === 'project';
  const projectVideoUrl = isProject
    ? selection.item.links.videoDemoUrl
    : undefined;
  const hasProjectVideo = hasNonEmptyUrl(projectVideoUrl);
  const hasLocalVideo = isLocalVideoAsset(projectVideoUrl);
  const safeSlideIndex =
    designImages.length > 0 ? activeSlideIndex % designImages.length : 0;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="detail-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#221346]/60 p-4 backdrop-blur-xs sm:p-6"
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <div
        className={`portfolio-panel relative flex max-h-[92vh] w-full flex-col overflow-hidden ${
          isDesign ? 'max-w-4xl' : 'max-w-2xl'
        }`}
      >
        <div className="flex items-center justify-between gap-4 border-b border-[var(--border-soft)] bg-white/85 px-6 py-4">
          <div className="flex items-center gap-3">
            <p className="text-xs font-bold tracking-wide text-[var(--accent-blush-deep)] uppercase">
              {isDesign
                ? 'Design Gallery'
                : showingVideo
                  ? 'Project Video Demo'
                  : 'My Projects'}
            </p>
            {isDesign && designImages.length > 1 && (
              <span className="rounded-md bg-[var(--panel-tint)] px-2 py-0.5 text-[11px] font-semibold text-[var(--ink-primary)]">
                Screen {safeSlideIndex + 1} of {designImages.length}
              </span>
            )}
          </div>

          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Close detail modal"
            className="inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-[var(--border-soft)] bg-white text-[var(--ink-primary)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="overflow-y-auto px-6 py-5 sm:px-8 sm:py-6">
          <h2
            id="detail-modal-title"
            className="text-2xl font-extrabold tracking-tight text-[var(--ink-primary)]"
          >
            {selection.item.title}
          </h2>

          {/* Large Inspectable Preview Stage */}
          {isDesign ? (
            <div className="mt-4">
              <div className="relative flex min-h-[260px] items-center justify-center overflow-hidden rounded-xl border border-[var(--border-soft)] bg-gradient-to-br from-[#efe6fc] via-[#f6ecfb] to-[#fdeef6] p-3 sm:min-h-[380px] sm:p-4">
                {designImages.length > 0 ? (
                  <img
                    src={designImages[safeSlideIndex]}
                    alt={`${selection.item.imageAlt}${
                      designImages.length > 1
                        ? ` — screen ${safeSlideIndex + 1} of ${designImages.length}`
                        : ''
                    }`}
                    referrerPolicy="no-referrer"
                    className="max-h-[460px] w-full rounded-lg bg-white object-contain shadow-sm"
                  />
                ) : (
                  <div className="h-[260px] w-full">
                    <DesignVisual design={selection.item} />
                  </div>
                )}

                {designImages.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={() =>
                        setActiveSlideIndex((prev) =>
                          getNextGalleryIndex(prev, designImages.length, 'prev')
                        )
                      }
                      aria-label="Previous design screen"
                      className="absolute top-1/2 left-3 inline-flex h-10 w-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-[var(--border-soft)] bg-white/95 text-[var(--ink-primary)] shadow-md transition-all hover:scale-105 hover:border-[var(--accent)] hover:text-[var(--accent)]"
                    >
                      <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setActiveSlideIndex((prev) =>
                          getNextGalleryIndex(prev, designImages.length, 'next')
                        )
                      }
                      aria-label="Next design screen"
                      className="absolute top-1/2 right-3 inline-flex h-10 w-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-[var(--border-soft)] bg-white/95 text-[var(--ink-primary)] shadow-md transition-all hover:scale-105 hover:border-[var(--accent)] hover:text-[var(--accent)]"
                    >
                      <ChevronRight className="h-5 w-5" aria-hidden="true" />
                    </button>
                  </>
                )}
              </div>

              {/* Multi-Screen Thumbnail Strip */}
              {designImages.length > 1 && (
                <div className="mt-3 flex flex-wrap items-center gap-2">
                  {designImages.map((imgSrc, idx) => (
                    <button
                      key={`${imgSrc}-${idx}`}
                      type="button"
                      onClick={() => setActiveSlideIndex(idx)}
                      aria-label={`View screen ${idx + 1}`}
                      aria-current={idx === safeSlideIndex ? 'true' : undefined}
                      className={`h-14 w-20 cursor-pointer overflow-hidden rounded-lg border-2 bg-white transition-all ${
                        idx === safeSlideIndex
                          ? 'border-[var(--accent)] shadow-xs'
                          : 'border-[var(--border-soft)] opacity-70 hover:opacity-100'
                      }`}
                    >
                      <img
                        src={imgSrc}
                        alt=""
                        referrerPolicy="no-referrer"
                        className="h-full w-full object-cover"
                      />
                    </button>
                  ))}
                </div>
              )}
            </div>
          ) : isProject && showingVideo && hasLocalVideo && projectVideoUrl ? (
            <div className="mt-4 flex justify-center overflow-hidden rounded-xl border border-[var(--border-soft)] bg-[#190e33]">
              <video
                src={projectVideoUrl}
                controls
                autoPlay
                playsInline
                aria-label={`${selection.item.title} video demo`}
                className="max-h-[380px] w-full object-contain"
              />
            </div>
          ) : (
            <div className="mt-4 h-[240px] overflow-hidden rounded-xl border border-[var(--border-soft)] bg-[var(--panel-tint)] sm:h-[290px]">
              <ProjectVisual project={selection.item} />
            </div>
          )}

          <p className="mt-4 text-sm leading-relaxed text-[var(--ink-secondary)]">
            {selection.item.description}
          </p>

          {/* Tools & Design Tags / Technology Stack */}
          <div className="mt-4 flex flex-wrap items-center gap-2">
            {isDesign &&
              selection.item.tools?.map((tool) => (
                <span
                  key={`tool-${tool}`}
                  className="rounded-md border border-[var(--accent)]/30 bg-[var(--panel-tint)] px-2.5 py-1 text-xs font-bold text-[var(--accent-deep)]"
                >
                  {tool}
                </span>
              ))}
            {(isDesign
              ? deduplicateDesignTags(selection.item.tags, selection.item.tools)
              : selection.item.techStack
            ).map((tag) => (
              <span
                key={tag}
                className="rounded-md border border-[var(--border-soft)] bg-white px-2.5 py-1 text-xs font-semibold text-[var(--ink-primary)]"
              >
                {tag}
              </span>
            ))}
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-[var(--border-soft)] pt-4">
            {isDesign ? (
              <>
                {hasNonEmptyUrl(selection.item.links.figmaUrl) && (
                  <a
                    href={selection.item.links.figmaUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[40px] items-center gap-2 rounded-lg bg-[var(--accent)] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[var(--accent-deep)]"
                  >
                    <span>View on Figma</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                )}
                {hasNonEmptyUrl(selection.item.links.websiteUrl) && (
                  <a
                    href={selection.item.links.websiteUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[40px] items-center gap-2 rounded-lg bg-[var(--accent)] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[var(--accent-deep)]"
                  >
                    <span>Live Website</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                )}
                {hasNonEmptyUrl(selection.item.links.behanceUrl) && (
                  <a
                    href={selection.item.links.behanceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-[var(--border-soft)] bg-white px-4 py-2 text-xs font-semibold text-[var(--ink-primary)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
                  >
                    <span>View on Behance</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                )}
              </>
            ) : (
              <>
                {hasNonEmptyUrl(selection.item.links.liveWebsiteUrl) && (
                  <a
                    href={selection.item.links.liveWebsiteUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[40px] items-center gap-2 rounded-lg bg-[var(--accent)] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[var(--accent-deep)]"
                  >
                    <span>Live Website</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                )}
                {hasNonEmptyUrl(selection.item.links.githubUrl) && (
                  <a
                    href={selection.item.links.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-[var(--border-soft)] bg-white px-4 py-2 text-xs font-semibold text-[var(--ink-primary)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
                  >
                    <GitHubIcon className="h-3.5 w-3.5" />
                    <span>GitHub</span>
                  </a>
                )}
                {hasProjectVideo &&
                  (hasLocalVideo ? (
                    <button
                      type="button"
                      onClick={() => setShowingVideo((prev) => !prev)}
                      className="inline-flex min-h-[40px] cursor-pointer items-center gap-2 rounded-lg border border-[var(--accent-blush)] bg-[var(--panel-blush)] px-4 py-2 text-xs font-semibold text-[var(--accent-blush-deep)] transition-colors hover:bg-[#fbdce9]"
                    >
                      {showingVideo ? (
                        <>
                          <ImageIcon
                            className="h-3.5 w-3.5"
                            aria-hidden="true"
                          />
                          <span>View Preview</span>
                        </>
                      ) : (
                        <>
                          <Play
                            className="h-3.5 w-3.5 fill-current"
                            aria-hidden="true"
                          />
                          <span>Watch Demo</span>
                        </>
                      )}
                    </button>
                  ) : (
                    <a
                      href={projectVideoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-[var(--accent-blush)] bg-[var(--panel-blush)] px-4 py-2 text-xs font-semibold text-[var(--accent-blush-deep)] transition-colors hover:bg-[#fbdce9]"
                    >
                      <Play
                        className="h-3.5 w-3.5 fill-current"
                        aria-hidden="true"
                      />
                      <span>Watch Demo</span>
                    </a>
                  ))}
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
