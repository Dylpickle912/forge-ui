import { cva, type VariantProps } from 'class-variance-authority';
import { ChangeDetectionStrategy, Component, computed, inject, input } from '@angular/core';
import { type ClassValue } from 'clsx';
import { BrnProgress } from '../../../brain/progress/brn-progress';
import { hlm } from '../../../helpers/hlm';

export const progressVariants = cva(
	'relative w-full overflow-hidden rounded-full bg-pulsar-background-color-strong',
	{
		variants: {
			size: {
				default: 'h-2',
				sm: 'h-1',
				lg: 'h-3',
			},
			color: {
				primary: '[--progress-fill:var(--color-pulsar-primary)]',
				success: '[--progress-fill:var(--color-pulsar-success)]',
				warning: '[--progress-fill:var(--color-pulsar-warning)]',
				error: '[--progress-fill:var(--color-pulsar-error)]',
			},
		},
		defaultVariants: {
			size: 'default',
			color: 'primary',
		},
	},
);

export type ProgressVariants = VariantProps<typeof progressVariants>;

/**
 * A progress bar, determinate or not.
 *
 * The fill is positioned and scaled rather than animated by width, so the indeterminate sweep
 * runs on the compositor instead of forcing layout on every frame.
 *
 * Give it a name with `aria-label` or `aria-labelledby` — "63%" on its own does not say what
 * is 63% done.
 */
@Component({
	selector: 'hlm-progress',
	exportAs: 'hlmProgress',
	changeDetection: ChangeDetectionStrategy.OnPush,
	hostDirectives: [
		{
			directive: BrnProgress,
			inputs: ['value', 'min', 'max', 'valueText'],
		},
	],
	host: {
		'[class]': 'computedClass()',
	},
	template: `
		@if (progress.indeterminate()) {
			<div class="absolute inset-y-0 left-0 w-full animate-indeterminate rounded-full" [style.background]="fill()"></div>
		} @else {
			<div
				class="h-full rounded-full transition-[width] duration-300 ease-out"
				[style.width.%]="progress.percent()"
				[style.background]="fill()"
			></div>
		}
	`,
})
export class HlmProgress {
	protected readonly progress = inject(BrnProgress, { self: true });

	public readonly size = input<ProgressVariants['size']>('default');
	public readonly color = input<ProgressVariants['color']>('primary');

	/** Read from the variant's custom property, so the colour lives in one place. */
	protected readonly fill = computed(() => 'var(--progress-fill)');

	public readonly userClass = input<ClassValue>('', { alias: 'class' });
	protected readonly computedClass = computed(() =>
		hlm(progressVariants({ size: this.size(), color: this.color() }), this.userClass()),
	);
}
