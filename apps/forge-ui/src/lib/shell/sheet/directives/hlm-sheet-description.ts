import { computed, Directive, input } from '@angular/core';
import { CorSheetDescription } from '../../../engine';
import { ClassValue } from 'clsx';
import { hlm } from '../../../helpers/hlm';

@Directive({
	selector: '[hlmSheetDescription]',
	host: {
		'[class]': 'computedClass()'
	},
	hostDirectives: [CorSheetDescription]
})
export class HlmSheetDescription {
	public readonly userClass = input<ClassValue>('', { alias: 'class' });
	protected readonly computedClass = computed(() => hlm(
		'text-pulsar-text-color-subtle text-sm',
		this.userClass(),
	));
}
