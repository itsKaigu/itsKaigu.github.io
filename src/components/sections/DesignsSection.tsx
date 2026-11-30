import { useState } from 'react';
import { Expand, ExternalLink, Globe, Layers } from 'lucide-react';
import type { DesignWorkItem } from '../../types/portfolio';
import {
  hasNonEmptyUrl,
  resolveDesignGalleryImages,
} from '../../utils/portfolioLogic';
import { HorizontalCarousel } from '../shared/HorizontalCarousel';
import { PanelCornerWave, SparkleStar } from '../shared/PanelDecorations';

interface DesignsSectionProps {
  designs: DesignWorkItem[];
  onSelectDesign: (design: DesignWorkItem) => void;
}

export function DesignVisual({ design }: { design: DesignWorkItem }) {
  const [failed, setFailed] = useState(false);
  const src = design.thumbnail.trim();

  if (!src || failed) {
    const isWebDesign = Boolean(design.links.websiteUrl);
    return (
      <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#efe6fc] via-[#f7ecfb] to-[#fdeef6] p-5 text-center">
        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/90 text-[var(--accent)] shadow-xs">
          {isWebDesign ? (
            <Globe className="h-5 w-5" aria-hidden="true" />
          ) : (
            <Layers className="h-5 w-5" aria-hidden="true" />
          )}
        </div>
        <p className="mt-2.5 font-display text-sm font-bold text-[var(--ink-primary)]">
          {design.title}
        </p>
        <p className="mt-1 max-w-[190px] text-[11px] leading-snug text-[var(--ink-secondary)]">
          Design preview placeholder
        </p>
      </div>
    );
  }

  if (!design.isPlaceholderImage) {
    return (
      <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#efe6fc] via-[#f6ecfb] to-[#fdeef6] p-3">
        <div className="flex h-full w-full items-center justify-center overflow-hidden rounded-lg border border-white/90 bg-white shadow-sm transition-transform duration-300 ease-out group-hover:scale-[1.03]">
          <img
            src={src}
            alt={design.imageAlt}
            referrerPolicy="no-referrer"
            onError={() => setFailed(true)}
            className="h-full w-full object-contain"
          />
        </div>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={design.imageAlt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className="h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
    />
  );
}

export function DesignsSection({
  designs,
  onSelectDesign,
}: DesignsSectionProps) {
  return (
    <section
      id="designs"
      aria-labelledby="designs-heading"
      className="portfolio-panel flex h-full flex-col justify-between p-7 sm:p-9"
    >
      <PanelCornerWave position="bottom-left" />

      <div className="relative z-10 flex h-full flex-col">
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <h2
              id="designs-heading"
              className="text-2xl font-extrabold tracking-tight text-[var(--ink-primary)] sm:text-[1.75rem]"
            >
              My Designs
            </h2>
            <span
              aria-hidden="true"
              className="hidden h-px w-10 bg-[var(--ink-primary)]/30 sm:inline-block"
            />
          </div>
          <SparkleStar className="h-4 w-4 text-[var(--accent-blush-deep)]" />
        </div>

        {/* Horizontally Scrollable Interactive Design Gallery */}
        <HorizontalCarousel label="My Designs" testId="designs-carousel">
          {designs.map((design) => {
            const galleryCount = resolveDesignGalleryImages(design).length;

            return (
              <article
                key={design.id}
                className="group flex w-[284px] shrink-0 snap-start flex-col justify-between overflow-hidden rounded-xl border border-[var(--border-soft)] bg-white/92 shadow-xs transition-shadow hover:shadow-md sm:w-[348px] lg:w-[388px]"
              >
                <div className="flex flex-1 flex-col">
                  <button
                    type="button"
                    onClick={() => onSelectDesign(design)}
                    aria-label={`Preview ${design.title}`}
                    className="relative block aspect-[16/10] w-full shrink-0 cursor-pointer overflow-hidden bg-[var(--panel-tint)] text-left focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[var(--accent)]"
                  >
                    <DesignVisual design={design} />
                    <span className="pointer-events-none absolute right-2.5 bottom-2.5 inline-flex items-center gap-1 rounded-md bg-[#221346]/78 px-2 py-1 text-[10px] font-semibold text-white opacity-90 backdrop-blur-xs transition-opacity group-hover:opacity-100">
                      <Expand className="h-3 w-3" aria-hidden="true" />
                      <span>
                        {galleryCount > 1
                          ? `Inspect (${galleryCount})`
                          : 'Inspect'}
                      </span>
                    </span>
                  </button>

                  <div className="flex flex-1 flex-col px-4 pt-3.5 pb-3">
                    <h3 className="text-sm font-bold text-[var(--ink-primary)] sm:text-[15px]">
                      <button
                        type="button"
                        onClick={() => onSelectDesign(design)}
                        className="cursor-pointer text-left transition-colors hover:text-[var(--accent)]"
                      >
                        {design.title}
                      </button>
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-[var(--ink-secondary)]">
                      {design.description}
                    </p>

                    {design.tags.length > 0 && (
                      <ul
                        aria-label={`${design.title} tags`}
                        className="mt-3 flex flex-wrap gap-1.5 pt-0.5"
                      >
                        {design.tags.map((tag) => (
                          <li
                            key={tag}
                            className="rounded-md border border-[var(--border-soft)] bg-[var(--panel-tint)]/75 px-2 py-0.5 text-[10px] font-semibold text-[var(--ink-primary)]"
                          >
                            {tag}
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </div>

                {/* Primary in-portfolio preview action + optional Live Website link */}
                <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-soft)]/80 px-4 py-2.5 text-xs font-semibold">
                  <button
                    type="button"
                    onClick={() => onSelectDesign(design)}
                    className="inline-flex cursor-pointer items-center gap-1.5 text-[var(--accent)] transition-colors hover:text-[var(--accent-deep)]"
                  >
                    <Expand className="h-3 w-3" aria-hidden="true" />
                    <span>Preview Design</span>
                  </button>

                  {hasNonEmptyUrl(design.links.websiteUrl) && (
                    <a
                      href={design.links.websiteUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-[var(--ink-primary)] transition-colors hover:text-[var(--accent)]"
                    >
                      <span>Live Website</span>
                      <ExternalLink className="h-3 w-3" aria-hidden="true" />
                    </a>
                  )}
                </div>
              </article>
            );
          })}
        </HorizontalCarousel>
      </div>
    </section>
  );
}
