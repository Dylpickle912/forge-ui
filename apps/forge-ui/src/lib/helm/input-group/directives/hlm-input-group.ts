import { cva, type VariantProps } from 'class-variance-authority';
import { computed, Directive, input } from '@angular/core';
import { type ClassValue } from 'clsx';
import { hlm } from '../../../helpers/hlm';

export const inputGroupVariants = cva(
	[
		'flex w-full items-stretch overflow-hidden rounded-forge-default border',
		'border-forge-border-color-default bg-forge-background-color-default',
		'hover:border-forge-border-color-strong',
		// The group wears the border and the focus outline on the control's behalf, so the
		// whole assembly lights up as one field instead of just the bare input in the middle.
		'focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-solid focus-within:outline-forge-primary',
		// The input inside gives up its own chrome — two borders and two outlines around one
		// field is the thing that makes a hand-built input group look wrong.
		'[&_input]:min-w-0 [&_input]:flex-1 [&_input]:border-0 [&_input]:bg-transparent',
		'[&_input]:outline-none [&_input:focus-visible]:outline-none',
		'[&_input]:hover:border-0',
		// Both selectors, because the control inside is not always a native input: the date
		// field is a group of spinbuttons and marks itself with data-disabled.
		'has-[input:disabled]:cursor-not-allowed has-[input:disabled]:border-forge-border-color-subtle has-[input:disabled]:bg-forge-background-color-disabled',
		'has-[[data-disabled]]:cursor-not-allowed has-[[data-disabled]]:border-forge-border-color-subtle has-[[data-disabled]]:bg-forge-background-color-disabled',
	].join(' '),
	{
		variants: {
			size: {
				default: 'h-8 text-sm',
				sm: 'h-6 text-xs',
				lg: 'h-10 text-base',
			},
			error: {
				true: 'border-forge-error-text hover:border-forge-error-text focus-within:outline-forge-error',
				false: '',
			},
		},
		defaultVariants: {
			size: 'default',
			error: false,
		},
	},
);

export type InputGroupVariants = VariantProps<typeof inputGroupVariants>;

/**
 * An input with things welded to one or both ends — a prefix, a unit, a button.
 *
 * The group owns the border and the focus outline, and strips them from the input inside, so
 * the assembly reads as one field. A hand-built version usually ends up with two borders and
 * the outline drawn around only the middle, which is what gives it away.
 *
 * It does not use `hlmInput` on the inner control: those styles are for a standalone field and
 * would fight this one. Put a plain `<input>` inside.
 */
@Directive({
	selector: '[hlmInputGroup]',
	exportAs: 'hlmInputGroup',
	host: {
		'[class]': 'computedClass()',
	},
})
export class HlmInputGroup {
	public readonly size = input<InputGroupVariants['size']>('default');
	public readonly error = input<InputGroupVariants['error']>(false);

	public readonly userClass = input<ClassValue>('', { alias: 'class' });
	protected readonly computedClass = computed(() =>
		hlm(inputGroupVariants({ size: this.size(), error: this.error() }), this.userClass()),
	);
}

/**
 * Static text or an icon at either end — a currency symbol, a unit, a domain.
 *
 * Mark it `aria-hidden` when it merely repeats something the label already says; leave it
 * readable when it carries meaning the label does not, like the unit a number is in.
 */
@Directive({
	selector: '[hlmInputGroupAddon]',
	exportAs: 'hlmInputGroupAddon',
	host: {
		'[class]': 'computedClass()',
	},
})
export class HlmInputGroupAddon {
	public readonly userClass = input<ClassValue>('', { alias: 'class' });
	protected readonly computedClass = computed(() =>
		hlm(
			[
				'inline-flex shrink-0 select-none items-center justify-center gap-1.5 px-2.5',
				'bg-forge-background-color-subtle text-forge-text-color-subtle',
				// Only between the addon and the field, so the outer corners stay rounded by
				// the group.
				'first:border-e last:border-s border-forge-border-color-subtle',
			].join(' '),
			this.userClass(),
		),
	);
}

/**
 * A button welded to an end.
 *
 * Separate from the addon because it is interactive: it keeps a pointer cursor and a hover
 * state, and it is lifted on focus so its outline is drawn whole rather than clipped by the
 * group's `overflow: hidden`.
 */
@Directive({
	selector: 'button[hlmInputGroupButton]',
	exportAs: 'hlmInputGroupButton',
	host: {
		type: 'button',
		'[class]': 'computedClass()',
	},
})
export class HlmInputGroupButton {
	public readonly userClass = input<ClassValue>('', { alias: 'class' });
	protected readonly computedClass = computed(() =>
		hlm(
			[
				'inline-flex shrink-0 cursor-pointer items-center justify-center gap-1.5 px-2.5',
				'bg-forge-background-color-subtle text-forge-text-color-default',
				'hover:bg-forge-background-color-strong',
				'first:border-e last:border-s border-forge-border-color-subtle',
				'disabled:pointer-events-none disabled:opacity-50',
				'focus-visible:relative focus-visible:z-10 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-solid focus-visible:outline-forge-primary',
			].join(' '),
			this.userClass(),
		),
	);
}
