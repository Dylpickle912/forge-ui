import { computed, Directive, input } from '@angular/core';
import { type ClassValue } from 'clsx';
import { hlm } from '../../../helpers/hlm';

/**
 * The validation message for a control.
 *
 * It carries `role="alert"`, so a message that appears after the user has moved on is
 * announced without stealing focus. Render it only when there is something to say — an empty
 * alert region that is always present announces nothing when it fills.
 */
@Directive({
	selector: '[hlmFieldError]',
	exportAs: 'hlmFieldError',
	host: {
		'[class]': 'computedClass()',
		role: 'alert',
	},
})
export class HlmFieldError {
	public readonly userClass = input<ClassValue>('', { alias: 'class' });
	protected readonly computedClass = computed(() =>
		hlm('text-xs leading-relaxed text-pulsar-error-text', this.userClass()),
	);
}
