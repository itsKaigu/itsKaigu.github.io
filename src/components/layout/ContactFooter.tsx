import { useEffect, useRef, useState } from 'react';
import { Check, Copy, Mail } from 'lucide-react';
import type { PortfolioProfile } from '../../types/portfolio';
import {
  HandDrawnSwoosh,
  PanelCornerWave,
  SparkleStar,
  SubtleHeartFlourish,
} from '../shared/PanelDecorations';
import { BehanceIcon, GitHubIcon, LinkedInIcon } from '../shared/SocialIcons';

interface ContactFooterProps {
  profile: PortfolioProfile;
}

export function ContactFooter({ profile }: ContactFooterProps) {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const copyTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
    } catch {
      // Fallback: still acknowledge copy attempt if clipboard API is restricted
    } finally {
      setCopiedEmail(true);
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
      copyTimerRef.current = window.setTimeout(() => {
        setCopiedEmail(false);
        copyTimerRef.current = null;
      }, 2200);
    }
  };

  return (
    <div id="contact" className="space-y-4">
      <section
        aria-labelledby="contact-heading"
        className="portfolio-panel px-7 py-9 sm:px-12 sm:py-11"
      >
        <PanelCornerWave position="bottom-right" />
        <SubtleHeartFlourish className="pointer-events-none absolute right-6 bottom-5 z-10 hidden h-8 w-8 -rotate-12 text-white/95 sm:block" />
        <SparkleStar className="pointer-events-none absolute top-6 right-8 h-4 w-4 text-[var(--accent)]" />
        <SparkleStar className="pointer-events-none absolute top-11 right-6 h-2.5 w-2.5 text-[var(--accent-blush-deep)]" />

        <div className="relative z-10 grid grid-cols-1 items-center gap-8 md:grid-cols-12">
          {/* Left Side: "Let's Work Together!" Heading & Invitation */}
          <div className="md:col-span-6">
            <h2
              id="contact-heading"
              className="text-3xl font-extrabold leading-[1.06] tracking-tight text-[var(--ink-primary)] sm:text-4xl lg:text-[2.6rem]"
            >
              Let&apos;s Work
              <span className="block text-[var(--accent)]">Together!</span>
            </h2>

            <div className="mt-2 flex items-center gap-2">
              <HandDrawnSwoosh className="h-4 w-40 text-[var(--accent)]" />
              <SparkleStar className="h-3.5 w-3.5 text-[var(--accent-blush-deep)]" />
            </div>

            <p className="mt-4 max-w-[42ch] text-sm leading-relaxed text-[var(--ink-secondary)]">
              {profile.contactInvitation}
            </p>

            <p className="mt-6 text-[11px] font-bold tracking-[0.18em] text-[var(--ink-primary)]/70 uppercase">
              Thank you for visiting
            </p>
          </div>

          {/* Right Side: Clean Vertical Divider + Recognisable Social & Contact Links */}
          <div className="border-t border-[var(--border-soft)] pt-6 md:col-span-6 md:border-t-0 md:border-l md:pt-0 md:pl-10">
            <ul className="space-y-3.5 text-sm font-semibold text-[var(--ink-primary)]">
              <li className="flex flex-wrap items-center gap-2.5">
                <a
                  href={`mailto:${profile.email}`}
                  className="inline-flex items-center gap-3 transition-colors hover:text-[var(--accent)]"
                >
                  <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[var(--ink-primary)] text-white">
                    <Mail className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <span>{profile.email}</span>
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className="inline-flex items-center gap-1 rounded-md border border-[var(--border-soft)] bg-white/90 px-2 py-1 text-[11px] font-semibold text-[var(--ink-secondary)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="h-3 w-3 text-[var(--accent)]" aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3 w-3" aria-hidden="true" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </li>

              <li>
                <a
                  href={profile.socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-3 transition-colors hover:text-[var(--accent)]"
                >
                  <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[var(--ink-primary)] text-white">
                    <LinkedInIcon className="h-4 w-4" />
                  </span>
                  <span>LinkedIn · {profile.socials.linkedinHandle}</span>
                </a>
              </li>

              <li>
                <a
                  href={profile.socials.behance}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-3 transition-colors hover:text-[var(--accent)]"
                >
                  <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[var(--ink-primary)] text-white">
                    <BehanceIcon className="h-4 w-4" />
                  </span>
                  <span>{profile.socials.behanceHandle}</span>
                </a>
              </li>

              <li>
                <a
                  href={profile.socials.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-3 transition-colors hover:text-[var(--accent)]"
                >
                  <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[var(--ink-primary)] text-white">
                    <GitHubIcon className="h-4 w-4" />
                  </span>
                  <span>{profile.socials.githubHandle}</span>
                </a>
              </li>
            </ul>
          </div>
        </div>
      </section>

      <footer className="flex flex-wrap items-center justify-between gap-2 px-1 text-xs font-medium text-[var(--ink-primary)]/75">
        <span>© {new Date().getFullYear()} {profile.fullName}</span>
        <a
          href={profile.githubPagesUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="transition-colors hover:text-[var(--ink-primary)]"
        >
          itskaigu.github.io
        </a>
      </footer>
    </div>
  );
}
