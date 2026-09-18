import { computed, Directive } from '@angular/core';
import { CorDialogTitle } from '../../../engine';
import { ClassValue } from 'clsx';
import { hlm } from '@forge-ui';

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
