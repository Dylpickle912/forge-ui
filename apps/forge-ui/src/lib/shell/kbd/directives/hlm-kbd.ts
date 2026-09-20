import { cva, type VariantProps } from 'class-variance-authority';
import { computed, Directive, input } from '@angular/core';
import { type ClassValue } from 'clsx';
import { hlm } from '../../../helpers/hlm';

export const kbdVariants = cva(
	[
		'inline-flex select-none items-center justify-center rounded-pulsar-default border font-mono',
		'border-pulsar-border-color-default bg-pulsar-background-color-subtle text-pulsar-text-color-default',
		// The faint bottom edge is what reads as a key rather than a code span.
		'border-b-2',
	].join(' '),
	{
		variants: {
			size: {
				default: 'h-5 min-w-5 px-1.5 text-[11px]',
				sm: 'h-4 min-w-4 px-1 text-[10px]',
				lg: 'h-6 min-w-6 px-2 text-xs',
			},
		},
		defaultVariants: {
			size: 'default',
		},
	},
);

export type KbdVariants = VariantProps<typeof kbdVariants>;

/**
 * A keyboard key, styled to look like one.
 *
 * Apply it to a `<kbd>`: the element is the semantics, and there is nothing to add to it. A
 * chord is several `<kbd>` elements with the separator between them, not one containing
 * "Ctrl+K" — that way each key is its own word to a screen reader rather than a run of
 * punctuation.
 *
 * The glyphs are a problem worth knowing about: "⌘" is announced inconsistently and sometimes
 * not at all. Where the shortcut matters, give the surrounding element an aria-label spelling
 * it out and mark the keys aria-hidden.
 */
@Directive({
	selector: 'kbd[hlmKbd]',
	exportAs: 'hlmKbd',
	host: {
		'[class]': 'computedClass()',
	},
})
export class HlmKbd {
	public readonly size = input<KbdVariants['size']>('default');

	public readonly userClass = input<ClassValue>('', { alias: 'class' });
	protected readonly computedClass = computed(() => hlm(kbdVariants({ size: this.size() }), this.userClass()));
}

/**
 * A group of keys pressed together.
 *
 * It exists to hold the separators at the right size and spacing; the keys inside stay
 * individual `<kbd>` elements.
 */
@Directive({
	selector: '[hlmKbdGroup]',
	exportAs: 'hlmKbdGroup',
	host: {
		'[class]': 'computedClass()',
	},
})
export class HlmKbdGroup {
	public readonly userClass = input<ClassValue>('', { alias: 'class' });
	protected readonly computedClass = computed(() =>
		hlm('inline-flex items-center gap-1 text-pulsar-text-color-subtle', this.userClass()),
	);
}
