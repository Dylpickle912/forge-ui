import { computed, Directive, input } from '@angular/core';
import { type ClassValue } from 'clsx';
import { BrnToggleGroupItem } from '../../../brain/toggle-group/brn-toggle-group-item';
import { toggleVariants, type ToggleVariants } from '../../toggle/directives/hlm-toggle';
import { hlm } from '../../../helpers/hlm';

/**
 * One styled button in an `[hlmToggleGroup]`.
 *
 * It reuses `toggleVariants` so a grouped button and a standalone Toggle are the same object
 * visually; the group's `joined` appearance is what strips the borders and corners back.
 */
@Directive({
	selector: 'button[hlmToggleGroupItem]',
	exportAs: 'hlmToggleGroupItem',
	hostDirectives: [{ directive: BrnToggleGroupItem, inputs: ['value', 'disabled'] }],
	host: {
		'[class]': 'computedClass()',
	},
})
export class HlmToggleGroupItem {
	public readonly appearance = input<ToggleVariants['appearance']>('ghost');
	public readonly size = input<ToggleVariants['size']>('default');

	public readonly userClass = input<ClassValue>('', { alias: 'class' });
	protected readonly computedClass = computed(() =>
		hlm(toggleVariants({ appearance: this.appearance(), size: this.size() }), this.userClass()),
	);
}
