import { computed, Directive, input } from '@angular/core';
import { BrnSheetDescription } from '../../../brain';
import { ClassValue } from 'clsx';
import { hlm } from '../../../helpers/hlm';

@Directive({
	selector: '[hlmSheetDescription]',
	host: {
		'[class]': 'computedClass()'
	},
	hostDirectives: [BrnSheetDescription]
})
export class HlmSheetDescription {
	public readonly userClass = input<ClassValue>('', { alias: 'class' });
	protected readonly computedClass = computed(() => hlm(
		'text-pulsar-text-color-subtle text-sm',
		this.userClass(),
	));
}
