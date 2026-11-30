import { useState } from 'react';
import { User } from 'lucide-react';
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
  const [photoError, setPhotoError] = useState(false);
  const hasPhoto = Boolean(profile.portraitImageUrl.trim()) && !photoError;

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="portfolio-panel flex h-full flex-col justify-between p-7 sm:p-9"
    >
      <PanelCornerWave position="bottom-left" />

      <div className="relative z-10 grid h-full grid-cols-1 items-center gap-7 sm:grid-cols-12">
        {/* Left Copy Column */}
        <div className="flex flex-col justify-center sm:col-span-7">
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

            <p className="mt-4 text-sm leading-[1.68] text-[var(--ink-secondary)]">
              {profile.aboutText}
            </p>
          </div>

          <div className="mt-5">
            <p className="font-script text-xl font-bold text-[var(--accent-deep)]">
              {profile.aboutSignOff}
            </p>
            <HandDrawnSwoosh className="mt-0.5 h-3 w-28 text-[var(--accent)]" />
          </div>
        </div>

        {/* Right Arched Profile Photo Placeholder (Matching Reference Arch Frame) */}
        <div className="relative flex items-center justify-center sm:col-span-5">
          <SubtleHeartFlourish className="absolute -top-2 left-0 h-5 w-5 -rotate-12 text-[var(--accent-blush-deep)]" />

          <div className="relative aspect-[4/5] w-44 overflow-hidden rounded-t-full rounded-b-2xl border-4 border-white bg-gradient-to-b from-[#ede3fb] via-[#f6e8f8] to-[#f8dfec] shadow-md sm:w-full sm:max-w-[200px]">
            {hasPhoto ? (
              <img
                src={profile.portraitImageUrl}
                alt={profile.portraitAlt}
                referrerPolicy="no-referrer"
                onError={() => setPhotoError(true)}
                className="h-full w-full object-cover object-[50%_20%]"
              />
            ) : (
              <div className="flex h-full w-full flex-col items-center justify-center px-4 text-center">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-white/85 text-[var(--accent)] shadow-xs">
                  <User className="h-8 w-8" aria-hidden="true" />
                </div>
                <p className="mt-3 font-display text-sm font-bold text-[var(--ink-primary)]">
                  Photo Placeholder
                </p>
                <p className="mt-1 text-[11px] leading-snug text-[var(--ink-secondary)]">
                  Update portraitImageUrl in src/data/profile.ts
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
