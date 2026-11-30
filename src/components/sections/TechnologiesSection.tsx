import type { TechGroup } from '../../types/portfolio';
import { PanelCornerWave, SparkleStar } from '../shared/PanelDecorations';
import { TechGlyph } from '../shared/TechIcons';

interface TechnologiesSectionProps {
  techGroups: TechGroup[];
}

export function TechnologiesSection({ techGroups }: TechnologiesSectionProps) {
  return (
    <section
      id="technologies"
      aria-labelledby="technologies-heading"
      className="portfolio-panel flex h-full flex-col justify-between p-7 sm:p-9"
    >
      <PanelCornerWave position="bottom-right" />

      <div className="relative z-10 flex h-full flex-col justify-between">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h2
              id="technologies-heading"
              className="text-2xl font-extrabold tracking-tight text-[var(--ink-primary)] sm:text-[1.75rem]"
            >
              Technologies &amp; Tools
            </h2>
            <div
              aria-hidden="true"
              className="mt-2 h-0.5 w-12 rounded-full bg-[var(--accent)]/60"
            />
          </div>

          <div className="flex items-center gap-1 text-[var(--ink-primary)]">
            <SparkleStar className="h-4 w-4" />
            <SparkleStar className="mt-3 h-2.5 w-2.5 text-[var(--accent-blush-deep)]" />
          </div>
        </div>

        {/* Clean 3-Category Stack with Uniform Icon Sizing and Spacing */}
        <div data-testid="technologies-grid" className="mt-6 space-y-5">
          {techGroups.map((group) => (
            <div key={group.id}>
              <h3 className="text-[11px] font-bold tracking-wider text-[var(--accent-blush-deep)] uppercase">
                {group.label}
              </h3>

              <ul className="mt-2.5 grid grid-cols-3 gap-x-2 gap-y-3 sm:grid-cols-4 lg:grid-cols-7 lg:gap-x-1.5">
                {group.items.map((tech) => (
                  <li
                    key={tech.id}
                    className="flex flex-col items-center text-center"
                  >
                    <TechGlyph id={tech.id} />
                    <span className="mt-1.5 text-[11px] leading-[1.2] font-medium whitespace-nowrap text-[var(--ink-secondary)]">
                      {tech.name}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
