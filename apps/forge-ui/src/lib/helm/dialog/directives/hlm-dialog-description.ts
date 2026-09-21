import { computed, Directive, input } from '@angular/core';
import { BrnDialogDescription } from '../../../brain';
import { ClassValue } from 'clsx';
import { hlm } from '../../../helpers/hlm';

@Directive({
	selector: '[hlmDialogDescription]',
	host: {
		'[class]': 'computedClass()',
	},
	hostDirectives: [BrnDialogDescription],
})
export class HlmDialogDescription {
	public readonly userClass = input<ClassValue>('', { alias: 'class' });
	protected readonly computedClass = computed(() => hlm('text-pulsar-text-color-subtle text-sm', this.userClass()));
}
