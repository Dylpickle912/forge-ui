import { computed, Directive, input } from '@angular/core';
import { CorDialogTitle } from '../../../engine';
import { ClassValue } from 'clsx';
import { hlm } from '../../../helpers/hlm';

@Directive({
	selector: '[hlmDialogTitle]',
	hostDirectives: [CorDialogTitle],
	host: {
		'[class]': 'computedClass()',
	}
})
export class HlmDialogTitle {
	public readonly userClass = input<ClassValue>('', { alias: 'class' });
	protected readonly computedClass = computed(() => hlm('text-lg font-semibold leading-none', this.userClass()));
}
