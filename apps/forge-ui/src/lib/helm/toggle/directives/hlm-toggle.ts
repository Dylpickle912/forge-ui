import { cva, type VariantProps } from 'class-variance-authority';
import { computed, Directive, input } from '@angular/core';
import { type ClassValue } from 'clsx';
import { BrnToggle } from '../../../brain/toggle/brn-toggle';
import { FOCUS_OUTLINE } from '../../../helpers/focus-outline';
import { hlm } from '../../../helpers/hlm';

export const toggleVariants = cva(
	[
		'inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 rounded-pulsar-default',
		'text-sm font-medium whitespace-nowrap text-pulsar-text-color-default',
		'hover:bg-pulsar-core-inverse/5',
		'data-[state=on]:bg-pulsar-primary-background-transparent data-[state=on]:text-pulsar-primary-text',
		'data-[disabled]:pointer-events-none data-[disabled]:opacity-50',
		FOCUS_OUTLINE,
	].join(' '),
	{
		variants: {
			appearance: {
				ghost: 'border border-transparent',
				outline: 'border border-pulsar-border-color-default data-[state=on]:border-pulsar-primary',
			},
			size: {
				default: 'h-8 min-w-8 px-2.5',
				sm: 'h-6 min-w-6 px-2 text-xs',
				lg: 'h-10 min-w-10 px-4',
			},
		},
		defaultVariants: {
			appearance: 'ghost',
			size: 'default',
		},
	},
);

export type ToggleVariants = VariantProps<typeof toggleVariants>;

/**
 * A button that stays pressed. Apply it to a `<button>`; the pressed state shows as the
 * primary transparent fill, which reads as "currently applied" without competing with a real
 * primary button.
 */
@Directive({
	selector: 'button[hlmToggle]',
	exportAs: 'hlmToggle',
	hostDirectives: [
		{
			directive: BrnToggle,
			inputs: ['pressed', 'disabled'],
			outputs: ['pressedChange', 'changed'],
		},
	],
	host: {
		'[class]': 'computedClass()',
	},
})
export class HlmToggle {
	public readonly appearance = input<ToggleVariants['appearance']>('ghost');
	public readonly size = input<ToggleVariants['size']>('default');

	public readonly userClass = input<ClassValue>('', { alias: 'class' });
	protected readonly computedClass = computed(() =>
		hlm(toggleVariants({ appearance: this.appearance(), size: this.size() }), this.userClass()),
	);
}
