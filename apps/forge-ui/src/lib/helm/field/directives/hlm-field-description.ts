import { computed, Directive, input } from '@angular/core';
import { type ClassValue } from 'clsx';
import { hlm } from '../../../helpers/hlm';

/**
 * Helper text under a control. Give it an id and point the control's `aria-describedby` at it
 * so it is announced with the control rather than skipped.
 */
@Directive({
	selector: '[hlmFieldDescription]',
	exportAs: 'hlmFieldDescription',
	host: {
		'[class]': 'computedClass()',
	},
})
export class HlmFieldDescription {
	public readonly userClass = input<ClassValue>('', { alias: 'class' });
	protected readonly computedClass = computed(() =>
		hlm('text-xs leading-relaxed text-pulsar-text-color-subtle', this.userClass()),
	);
}
