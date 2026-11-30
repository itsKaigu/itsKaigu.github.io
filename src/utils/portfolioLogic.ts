export function hasNonEmptyUrl(url?: string): boolean {
  return Boolean(url && url.trim().length > 0);
}

export function isLocalVideoAsset(url?: string): boolean {
  if (!hasNonEmptyUrl(url)) return false;
  return /\.(mp4|webm|mov)(\?.*)?$/i.test(url!.trim());
}

export function getAllTechNames(
  groups: { items: { name: string }[] }[]
): string[] {
  return groups.flatMap((group) => group.items.map((item) => item.name));
}

export interface CarouselScrollState {
  canScrollLeft: boolean;
  canScrollRight: boolean;
  hasOverflow: boolean;
}

export function getCarouselScrollState(
  scrollLeft: number,
  clientWidth: number,
  scrollWidth: number,
  tolerance = 4
): CarouselScrollState {
  const maxScrollLeft = Math.max(0, scrollWidth - clientWidth);
  const hasOverflow = maxScrollLeft > tolerance;
  return {
    canScrollLeft: hasOverflow && scrollLeft > tolerance,
    canScrollRight: hasOverflow && scrollLeft < maxScrollLeft - tolerance,
    hasOverflow,
  };
}

export function getNextScrollLeft(
  currentScrollLeft: number,
  stepPx: number,
  direction: 'left' | 'right',
  maxScrollLeft: number
): number {
  const clampedMax = Math.max(0, maxScrollLeft);
  if (direction === 'left') {
    return Math.max(0, currentScrollLeft - stepPx);
  }
  return Math.min(clampedMax, currentScrollLeft + stepPx);
}

export function resolveDesignGalleryImages(design: {
  thumbnail?: string;
  previewImages?: string[];
}): string[] {
  const fromPreview = (design.previewImages ?? [])
    .map((url) => url.trim())
    .filter(Boolean);
  if (fromPreview.length > 0) {
    return fromPreview;
  }
  const cover = design.thumbnail?.trim();
  return cover ? [cover] : [];
}

export function resolveProjectImages(project: {
  thumbnail?: string;
  screenshots?: string[];
}): string[] {
  const screenshots = (project.screenshots ?? [])
    .map((url) => url.trim())
    .filter(Boolean);
  if (screenshots.length > 0) {
    return screenshots;
  }
  const cover = project.thumbnail?.trim();
  return cover ? [cover] : [];
}

export function deduplicateDesignTags(
  tags: string[],
  tools?: string[]
): string[] {
  if (!tools || tools.length === 0) return tags;
  const toolSet = new Set(tools.map((t) => t.trim().toLowerCase()));
  return tags.filter((tag) => !toolSet.has(tag.trim().toLowerCase()));
}

export function getNextGalleryIndex(
  currentIndex: number,
  total: number,
  direction: 'prev' | 'next'
): number {
  if (total <= 1) return 0;
  if (direction === 'next') {
    return (currentIndex + 1) % total;
  }
  return (currentIndex - 1 + total) % total;
}
