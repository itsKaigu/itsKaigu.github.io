import { useState } from 'react';
import { Download, Menu, X } from 'lucide-react';
import type { PortfolioProfile } from '../../types/portfolio';

interface NavbarProps {
  profile: PortfolioProfile;
}

const NAV_LINKS = [
  { href: '#about', label: 'About' },
  { href: '#technologies', label: 'Technologies' },
  { href: '#designs', label: 'Designs' },
  { href: '#projects', label: 'Projects' },
  { href: '#contact', label: 'Contact' },
];

export function Navbar({ profile }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-white/50 bg-[#ece3fa]/88 backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-[1160px] items-center justify-between gap-8 px-5 sm:px-8">
        <a
          href="#top"
          className="font-display text-base font-bold tracking-tight text-[var(--ink-primary)] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)]"
        >
          {profile.brandWordmark}
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-6 text-sm font-medium text-[var(--ink-secondary)]"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="py-1 whitespace-nowrap shrink-0 transition-colors hover:text-[var(--accent)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2 shrink-0">
          <a
            href={profile.cvPdfPath}
            download={profile.cvFileName}
            className="hidden md:inline-flex items-center gap-1.5 rounded-lg bg-[var(--ink-primary)] px-3.5 py-1.5 text-xs font-semibold text-white whitespace-nowrap shrink-0 transition-colors hover:bg-[var(--accent)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
          >
            <Download className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Download CV</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((open) => !open)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={
              mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'
            }
            className="inline-flex md:hidden h-10 w-10 items-center justify-center rounded-lg border border-[var(--border-soft)] bg-white/85 text-[var(--ink-primary)]"
          >
            {mobileMenuOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div
          id="mobile-nav-drawer"
          className="border-t border-[var(--border-soft)] bg-white/95 px-5 py-4 md:hidden"
        >
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="flex min-h-[44px] items-center text-sm font-medium text-[var(--ink-primary)] hover:text-[var(--accent)]"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="mt-3 border-t border-[var(--border-soft)] pt-3">
            <a
              href={profile.cvPdfPath}
              download={profile.cvFileName}
              onClick={() => setMobileMenuOpen(false)}
              className="inline-flex min-h-[42px] w-full items-center justify-center gap-2 rounded-lg bg-[var(--ink-primary)] px-4 py-2 text-xs font-semibold text-white"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Download CV (PDF)</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
