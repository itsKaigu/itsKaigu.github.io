import { useState } from 'react';
import { ArrowRight, Mail, User } from 'lucide-react';
import type { PortfolioProfile } from '../../types/portfolio';
import {
  HeroBottomLeftWave,
  HeroPortraitRipples,
  HeroTopRightWave,
  SparkleStar,
  SubtleHeartFlourish,
} from '../shared/PanelDecorations';
import { BehanceIcon, GitHubIcon, LinkedInIcon } from '../shared/SocialIcons';

interface HeroSectionProps {
  profile: PortfolioProfile;
}

export function HeroSection({ profile }: HeroSectionProps) {
  const [portraitError, setPortraitError] = useState(false);
  const hasHeroPortrait =
    Boolean(profile.heroPortraitImageUrl?.trim()) && !portraitError;

  return (
    <section
      id="top"
      aria-label="Portfolio cover banner"
      className="portfolio-panel portfolio-panel-hero px-6 pt-7 pb-8 sm:px-10 sm:pt-9 sm:pb-10 lg:px-14 lg:pt-10 lg:pb-11"
    >
      {/* Flowing Abstract Corner Waves */}
      <HeroTopRightWave />
      <HeroBottomLeftWave />

      {/* Top Row: Corner Role Title + Portfolio Year Tag */}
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
          className="inline-flex items-center gap-1.5 whitespace-nowrap text-xs font-medium text-white drop-shadow-[0_1px_4px_rgba(78,40,158,0.45)] transition-opacity hover:opacity-85 sm:text-sm"
        >
          <span>{profile.portfolioYearLabel}</span>
          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
        </a>
      </div>

      {/* Main Two-Column Hero Body: Overlapping Typography Left/Center + Organic Ripple Portrait Right */}
      <div className="relative z-10 my-7 grid grid-cols-1 items-center gap-10 sm:my-8 md:my-6 md:grid-cols-12 md:gap-6 lg:my-7 lg:gap-8">
        {/* Left/Center-Left Column: Balanced Overlapping "portfolio" + High-Contrast Script Name */}
        <div className="relative flex flex-col items-center justify-center text-center md:col-span-7 lg:col-span-8">
          <SparkleStar className="pointer-events-none absolute -top-5 right-[14%] h-5 w-5 text-[var(--ink-primary)] sm:h-6 sm:w-6" />
          <SparkleStar className="pointer-events-none absolute -top-7 right-[10%] h-3 w-3 text-[var(--accent)]" />
          <SparkleStar className="pointer-events-none absolute top-1/2 left-[4%] hidden h-4 w-4 -translate-y-1/2 text-[var(--ink-primary)] sm:block" />

          <div className="relative inline-flex items-center justify-center pb-5 select-none sm:pb-6">
            <h1 className="font-display text-[clamp(3.7rem,10.5vw,7.7rem)] font-extrabold leading-[0.86] tracking-[-0.01em] text-[var(--ink-primary)]">
              portfolio
            </h1>

            {/* Layered Calligraphic Script Name Overlapping the Lower Edge with High Contrast */}
            <span className="font-script script-overlap-name pointer-events-none absolute top-[73%] left-1/2 w-max -translate-x-1/2 -translate-y-1/2 text-[clamp(2.25rem,5.2vw,4.15rem)] font-bold leading-none">
              {profile.fullName}
            </span>

            <SubtleHeartFlourish className="pointer-events-none absolute -right-4 bottom-2 hidden h-7 w-7 rotate-12 text-[var(--accent-blush-deep)]/85 sm:block md:-right-5 md:h-8 md:w-8" />
          </div>
        </div>

        {/* Right Column: Borderless Portrait Framed by Subtle Organic Concentric Ripple Outlines */}
        <div className="relative flex items-center justify-center md:col-span-5 md:justify-end lg:col-span-4 lg:pr-2">
          <div className="relative flex items-center justify-center p-6 sm:p-7">
            {/* Layered Organic Concentric Ripple Outlines (No Solid Background Fill) */}
            <HeroPortraitRipples className="pointer-events-none absolute inset-0 z-0 h-full w-full" />

            {/* Subtle Decorative Sparkles Around the Ripples */}
            <SparkleStar className="pointer-events-none absolute top-4 left-3 z-20 h-3.5 w-3.5 text-[var(--accent)] sm:h-4 sm:w-4" />
            <SparkleStar className="pointer-events-none absolute right-3 bottom-6 z-20 h-3 w-3 text-[var(--accent-blush-deep)]/80" />

            {/* Clean Transparent-Backdrop Portrait with Soft Organic Crop */}
            <div className="relative z-10 aspect-[4/5] w-[205px] overflow-hidden rounded-[44%_48%_46%_44%/38%_40%_46%_44%] sm:w-[230px] md:w-[220px] lg:w-[250px]">
              {hasHeroPortrait ? (
                <img
                  src={profile.heroPortraitImageUrl}
                  alt={profile.heroPortraitAlt}
                  referrerPolicy="no-referrer"
                  onError={() => setPortraitError(true)}
                  className="h-full w-full object-cover object-top drop-shadow-[0_12px_20px_rgba(78,40,158,0.16)]"
                />
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center px-4 text-center">
                  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-white/75 text-[var(--accent)] shadow-xs">
                    <User className="h-8 w-8" aria-hidden="true" />
                  </div>
                  <p className="mt-3 font-display text-sm font-bold text-[var(--ink-primary)]">
                    {profile.fullName}
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Social / Contact Links Bar Inside the Banner */}
      <div className="relative z-10 mt-6 flex flex-wrap items-center justify-center gap-x-5 gap-y-3 border-t border-[var(--ink-primary)]/10 pt-5 text-xs font-medium text-[var(--ink-primary)] sm:mt-7 sm:gap-x-6 sm:text-[13px]">
        <a
          href={profile.socials.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 whitespace-nowrap transition-colors hover:text-[var(--accent)]"
        >
          <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[var(--ink-primary)] text-white">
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
          className="inline-flex items-center gap-2 whitespace-nowrap transition-colors hover:text-[var(--accent)]"
        >
          <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[var(--ink-primary)] text-white">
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
          className="inline-flex items-center gap-2 whitespace-nowrap transition-colors hover:text-[var(--accent)]"
        >
          <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[var(--ink-primary)] text-white">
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
          className="inline-flex items-center gap-2 whitespace-nowrap transition-colors hover:text-[var(--accent)]"
        >
          <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[var(--ink-primary)] text-white">
            <GitHubIcon className="h-3.5 w-3.5" />
          </span>
          <span>{profile.socials.githubHandle}</span>
        </a>
      </div>
    </section>
  );
}
