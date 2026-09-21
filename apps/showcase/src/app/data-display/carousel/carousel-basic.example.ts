import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { BrnCarousel, HlmCarousel, HlmCarouselControl, HlmCarouselItem } from '@forge-ui';
import { DocsPreview } from '../../shared/docs';

const SLIDES = [
	{ id: 1, title: 'Deploy previews', body: 'A URL for every pull request.' },
	{ id: 2, title: 'Branch protection', body: 'Require a review before merging.' },
	{ id: 3, title: 'Audit log', body: 'Every change, with who made it.' },
	{ id: 4, title: 'Custom domains', body: 'Bring your own, with certificates handled.' },
	{ id: 5, title: 'Usage alerts', body: 'Know before you hit the limit.' },
	{ id: 6, title: 'Single sign-on', body: 'SAML and OIDC on the Enterprise plan.' },
];

/** Drag it, swipe it, or focus the track and use the arrow keys — the dots keep up either way. */
@Component({
	selector: 'app-carousel-basic-example',
	changeDetection: ChangeDetectionStrategy.OnPush,
	imports: [HlmCarousel, HlmCarouselItem, HlmCarouselControl, BrnCarousel, DocsPreview],
	template: `
		<docs-preview>
			<div class="flex w-full max-w-[34rem] flex-col gap-3">
				<div
					hlmCarousel
					#c="brnCarousel"
					id="car-track"
					aria-label="Platform features"
					(indexChanged)="current.set($event)"
				>
					@for (slide of slides; track slide.id) {
						<div
							hlmCarouselItem
							[id]="'car-slide-' + slide.id"
							[attr.aria-label]="slide.title + ', slide ' + slide.id + ' of ' + slides.length"
							class="flex w-56 flex-col gap-1 rounded-pulsar-default border border-pulsar-border-color-subtle p-4"
						>
							<span class="text-sm font-medium text-pulsar-text-color-strong">{{ slide.title }}</span>
							<span class="text-xs text-pulsar-text-color-subtle">{{ slide.body }}</span>
						</div>
					}
				</div>

				<div class="flex items-center justify-between gap-3">
					<div class="flex gap-1.5">
						@for (slide of slides; track slide.id; let i = $index) {
							<button
								type="button"
								[attr.aria-label]="'Go to slide ' + (i + 1)"
								[attr.aria-current]="current() === i ? 'true' : null"
								(click)="c.scrollToIndex(i)"
								[class]="dotClass(current() === i)"
							></button>
						}
					</div>

					<div class="flex gap-2">
						<button
							hlmCarouselControl
							id="car-prev"
							aria-label="Previous"
							[disabled]="!c.canScrollPrevious()"
							(click)="c.scrollBy(-1)"
						>
							<span aria-hidden="true">‹</span>
						</button>
						<button
							hlmCarouselControl
							id="car-next"
							aria-label="Next"
							[disabled]="!c.canScrollNext()"
							(click)="c.scrollBy(1)"
						>
							<span aria-hidden="true">›</span>
						</button>
					</div>
				</div>
			</div>
		</docs-preview>
	`,
})
export class CarouselBasicExample {
	protected readonly slides = SLIDES;
	protected readonly current = signal(0);

	protected dotClass(active: boolean): string {
		return [
			'size-2 cursor-pointer rounded-full border-0 p-0',
			active ? 'bg-pulsar-primary' : 'bg-pulsar-border-color-strong',
		].join(' ');
	}
}
