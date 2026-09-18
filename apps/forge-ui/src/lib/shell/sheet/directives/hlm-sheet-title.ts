import { computed, Directive, input } from '@angular/core';
import { CorSheetTitle } from '../../../engine';
import { ClassValue } from 'clsx';
import { hlm } from '../../../helpers/hlm';

@Directive({
	selector: '[hlmSheetTitle]',
	host: {
		'[class]': 'computedClass()',
	},
	hostDirectives: [CorSheetTitle]
})
export class HlmSheetTitle {
	public readonly userClass = input<ClassValue>('', { alias: 'class' });
	protected readonly computedClass = computed(() => hlm(
		'font-semibold',
		this.userClass()
	));
}
