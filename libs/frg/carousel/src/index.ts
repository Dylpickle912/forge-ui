import { FrgCarousel } from './lib/frg-carousel';
import { FrgCarouselContent } from './lib/frg-carousel-content';
import { FrgCarouselItem } from './lib/frg-carousel-item';
import { FrgCarouselNext } from './lib/frg-carousel-next';
import { FrgCarouselPrevious } from './lib/frg-carousel-previous';
import { FrgCarouselSlideDisplay } from './lib/frg-carousel-slide-display';

export * from './lib/frg-carousel';
export * from './lib/frg-carousel-content';
export * from './lib/frg-carousel-item';
export * from './lib/frg-carousel-next';
export * from './lib/frg-carousel-previous';
export * from './lib/frg-carousel-slide-display';

export const FrgCarouselImports = [
	FrgCarousel,
	FrgCarouselContent,
	FrgCarouselItem,
	FrgCarouselPrevious,
	FrgCarouselNext,
	FrgCarouselSlideDisplay,
] as const;
