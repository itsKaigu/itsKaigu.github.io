import { ArrowRight, Mail } from 'lucide-react';
import type { PortfolioProfile } from '../../types/portfolio';
import {
  HeroBottomLeftWave,
  HeroTopRightWave,
  SparkleStar,
  SubtleHeartFlourish,
} from '../shared/PanelDecorations';
import { BehanceIcon, GitHubIcon, LinkedInIcon } from '../shared/SocialIcons';

interface HeroSectionProps {
  profile: PortfolioProfile;
}

export function HeroSection({ profile }: HeroSectionProps) {
  return (
    <section
      id="top"
      aria-label="Portfolio cover banner"
      className="portfolio-panel portfolio-panel-hero px-6 pt-7 pb-8 sm:px-12 sm:pt-9 sm:pb-10 lg:px-16 lg:pt-11 lg:pb-12"
    >
      {/* Flowing Abstract Corner Shapes Matching Reference */}
      <HeroTopRightWave />
      <HeroBottomLeftWave />

      {/* Top Row: Corner Title + Portfolio Year Tag */}
      <div className="relative z-10 flex items-start justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="text-xs font-medium leading-snug text-[var(--ink-primary)] sm:text-sm">
            <span className="block">{profile.cornerTitleLine1}</span>
            <span className="block">{profile.cornerTitleLine2}</span>
          </div>
          <span
            aria-hidden="true"
            className="hidden h-px w-12 bg-[var(--ink-primary)]/40 sm:inline-block"
          />
        </div>

        <a
          href="#designs"
          className="inline-flex items-center gap-1.5 text-xs font-medium text-white transition-opacity hover:opacity-85 sm:text-sm"
        >
          <span>{profile.portfolioYearLabel}</span>
          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
        </a>
      </div>

      {/* Centerpiece: Oversized Bold "portfolio" + Layered Script Name */}
      <div className="relative z-10 my-10 flex flex-col items-center justify-center text-center sm:my-12 lg:my-14">
        <SparkleStar className="absolute -top-5 right-[22%] h-5 w-5 text-[var(--ink-primary)] sm:h-6 sm:w-6" />
        <SparkleStar className="absolute -top-7 right-[19%] h-3 w-3 text-[var(--accent)]" />
        <SparkleStar className="absolute top-1/2 left-[3%] hidden h-4 w-4 -translate-y-1/2 text-[var(--ink-primary)] sm:block" />

        <div className="relative inline-flex items-center justify-center select-none pb-2 sm:pb-3">
          <h1 className="font-display text-[clamp(3.6rem,13vw,9.8rem)] font-extrabold leading-[0.86] tracking-[-0.045em] text-[var(--ink-primary)]">
            portfolio
          </h1>

          {/* Layered Calligraphic Script Name Over the Main Heading */}
          <span
            className="font-script script-overlay-shadow pointer-events-none absolute top-[68%] left-1/2 w-max -translate-x-1/2 -translate-y-1/2 text-[clamp(1.6rem,4.3vw,3.7rem)] font-bold leading-none text-white"
          >
            {profile.fullName}
          </span>

          <SubtleHeartFlourish className="absolute -right-2 bottom-0 hidden h-7 w-7 rotate-12 text-white drop-shadow-sm sm:block md:right-[6%] md:h-9 md:w-9" />
        </div>
      </div>

      {/* Bottom Social / Contact Links Bar Inside the Banner */}
      <div className="relative z-10 mt-6 flex flex-wrap items-center justify-center gap-x-5 gap-y-3 pt-2 text-xs font-medium text-[var(--ink-primary)] sm:gap-x-6 sm:text-[13px]">
        <a
          href={profile.socials.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 transition-colors hover:text-[var(--accent)]"
        >
          <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-[var(--ink-primary)] text-white">
            <LinkedInIcon className="h-3.5 w-3.5" />
          </span>
          <span>{profile.socials.linkedinHandle}</span>
        </a>

        <span
          aria-hidden="true"
          className="hidden h-4 w-px bg-[var(--ink-primary)]/25 sm:inline-block"
        />

        <a
          href={`mailto:${profile.email}`}
          className="inline-flex items-center gap-2 transition-colors hover:text-[var(--accent)]"
        >
          <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-[var(--ink-primary)] text-white">
            <Mail className="h-3.5 w-3.5" aria-hidden="true" />
          </span>
          <span>{profile.email}</span>
        </a>

        <span
          aria-hidden="true"
          className="hidden h-4 w-px bg-[var(--ink-primary)]/25 sm:inline-block"
        />

        <a
          href={profile.socials.behance}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 transition-colors hover:text-[var(--accent)]"
        >
          <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-[var(--ink-primary)] text-white">
            <BehanceIcon className="h-3.5 w-3.5" />
          </span>
          <span>{profile.socials.behanceHandle}</span>
        </a>

        <span
          aria-hidden="true"
          className="hidden h-4 w-px bg-[var(--ink-primary)]/25 sm:inline-block"
        />

        <a
          href={profile.socials.github}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 transition-colors hover:text-[var(--accent)]"
        >
          <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-[var(--ink-primary)] text-white">
            <GitHubIcon className="h-3.5 w-3.5" />
          </span>
          <span>{profile.socials.githubHandle}</span>
        </a>
      </div>
    </section>
  );
}
