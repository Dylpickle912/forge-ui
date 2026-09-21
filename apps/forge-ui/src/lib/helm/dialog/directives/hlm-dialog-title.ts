import { computed, Directive, input } from '@angular/core';
import { BrnDialogTitle } from '../../../brain';
import { ClassValue } from 'clsx';
import { hlm } from '../../../helpers/hlm';

@Directive({
	selector: '[hlmDialogTitle]',
	hostDirectives: [BrnDialogTitle],
	host: {
		'[class]': 'computedClass()',
	}
})
export class HlmDialogTitle {
	public readonly userClass = input<ClassValue>('', { alias: 'class' });
	protected readonly computedClass = computed(() => hlm('text-lg font-semibold leading-none', this.userClass()));
}
