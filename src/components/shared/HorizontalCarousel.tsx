import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import {
  getCarouselScrollState,
  getNextScrollLeft,
  type CarouselScrollState,
} from '../../utils/portfolioLogic';

interface HorizontalCarouselProps {
  label: string;
  testId: string;
  children: ReactNode;
}

export function HorizontalCarousel({
  label,
  testId,
  children,
}: HorizontalCarouselProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [scrollState, setScrollState] = useState<CarouselScrollState>({
    canScrollLeft: false,
    canScrollRight: false,
    hasOverflow: false,
  });

  const syncScrollState = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    setScrollState(
      getCarouselScrollState(el.scrollLeft, el.clientWidth, el.scrollWidth)
    );
  }, []);

  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;

    syncScrollState();
    el.addEventListener('scroll', syncScrollState, { passive: true });
    window.addEventListener('resize', syncScrollState);

    let observer: ResizeObserver | null = null;
    if (typeof ResizeObserver !== 'undefined') {
      observer = new ResizeObserver(syncScrollState);
      observer.observe(el);
    }

    return () => {
      el.removeEventListener('scroll', syncScrollState);
      window.removeEventListener('resize', syncScrollState);
      observer?.disconnect();
    };
  }, [syncScrollState, children]);

  const scrollByDirection = (direction: 'left' | 'right') => {
    const el = trackRef.current;
    if (!el) return;
    const firstCard = el.firstElementChild as HTMLElement | null;
    const stepPx = firstCard
      ? firstCard.getBoundingClientRect().width + 16
      : Math.max(260, el.clientWidth * 0.78);
    const maxScrollLeft = Math.max(0, el.scrollWidth - el.clientWidth);
    const targetLeft = getNextScrollLeft(
      el.scrollLeft,
      stepPx,
      direction,
      maxScrollLeft
    );

    el.scrollTo({
      left: targetLeft,
      behavior: 'smooth',
    });
  };

  return (
    <div className="relative mt-5 flex flex-1 flex-col">
      {/* Left Navigation Arrow (visible when scrolled right) */}
      {scrollState.canScrollLeft && (
        <button
          type="button"
          onClick={() => scrollByDirection('left')}
          aria-label={`Scroll ${label} left`}
          className="absolute top-[42%] -left-3 z-20 inline-flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-[var(--border-soft)] bg-white/95 text-[var(--ink-primary)] shadow-md backdrop-blur-xs transition-all hover:scale-105 hover:border-[var(--accent)] hover:text-[var(--accent)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
        >
          <ChevronLeft className="h-4 w-4" aria-hidden="true" />
        </button>
      )}

      {/* Horizontal Scroll Container with Hidden Scrollbar + Touch/Trackpad Support */}
      <div
        ref={trackRef}
        data-testid={testId}
        role="region"
        aria-label={`${label} carousel`}
        tabIndex={0}
        onKeyDown={(event) => {
          if (event.key === 'ArrowRight') {
            event.preventDefault();
            scrollByDirection('right');
          } else if (event.key === 'ArrowLeft') {
            event.preventDefault();
            scrollByDirection('left');
          }
        }}
        className="no-scrollbar flex flex-1 snap-x snap-proximity gap-4 overflow-x-auto scroll-smooth pb-1 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
      >
        {children}
      </div>

      {/* Right Navigation Arrow (visible on right side of section) */}
      <button
        type="button"
        onClick={() => scrollByDirection('right')}
        disabled={!scrollState.canScrollRight}
        aria-label={`Scroll ${label} right`}
        className={`absolute top-[42%] -right-3 z-20 inline-flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-[var(--border-soft)] bg-white/95 text-[var(--ink-primary)] shadow-md backdrop-blur-xs transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)] ${
          scrollState.canScrollRight
            ? 'cursor-pointer hover:scale-105 hover:border-[var(--accent)] hover:text-[var(--accent)]'
            : 'pointer-events-none opacity-35 shadow-xs'
        }`}
      >
        <ChevronRight className="h-4 w-4" aria-hidden="true" />
      </button>
    </div>
  );
}
