import { computed, Directive, input } from '@angular/core';
import { CorDialogDescription } from '../../../engine';
import { ClassValue } from 'clsx';
import { hlm } from '../../../helpers/hlm';

@Directive({
	selector: '[hlmDialogDescription]',
	host: {
		'[class]': 'computedClass()',
	},
	hostDirectives: [CorDialogDescription],
})
export class HlmDialogDescription {
	public readonly userClass = input<ClassValue>('', { alias: 'class' });
	protected readonly computedClass = computed(() => hlm('text-pulsar-text-color-subtle text-sm', this.userClass()));
}
