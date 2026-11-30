import type { PortfolioProfile } from '../../types/portfolio';
import {
  HandDrawnSwoosh,
  PanelCornerWave,
  SubtleHeartFlourish,
} from '../shared/PanelDecorations';

interface AboutPanelProps {
  profile: PortfolioProfile;
}

export function AboutPanel({ profile }: AboutPanelProps) {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="portfolio-panel flex h-full flex-col justify-between p-7 sm:p-9"
    >
      <PanelCornerWave position="bottom-left" />

      <div className="relative z-10 flex h-full flex-col justify-between gap-7">
        <div>
          <div className="flex items-start justify-between gap-4">
            <div>
              <h2
                id="about-heading"
                className="text-2xl font-extrabold tracking-tight text-[var(--ink-primary)] sm:text-[1.75rem]"
              >
                About Me
              </h2>
              <div
                aria-hidden="true"
                className="mt-2 h-0.5 w-12 rounded-full bg-[var(--accent)]/60"
              />
            </div>

            <SubtleHeartFlourish className="h-6 w-6 -rotate-12 text-[var(--accent-blush-deep)]/85" />
          </div>

          <p className="mt-5 max-w-[56ch] text-[15px] leading-[1.76] text-[var(--ink-secondary)]">
            {profile.aboutText}
          </p>
        </div>

        <div className="pb-5 sm:pb-6">
          <p className="font-script text-[1.5rem] font-bold text-[var(--accent-deep)]">
            {profile.aboutSignOff}
          </p>
          <HandDrawnSwoosh className="mt-1 h-3.5 w-32 text-[var(--accent)]" />
        </div>
      </div>
    </section>
  );
}
