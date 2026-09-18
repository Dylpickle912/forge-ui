import { Component, computed, input } from '@angular/core';
import { ClassValue } from 'clsx';
import { hlm } from '../../../helpers/hlm';

@Component({
	selector: 'hlm-sheet-footer',
	template: '<ng-content />',
	host: {
		'[class]': 'computedClass()',
	}
})
export class HlmSheetFooter {
	public readonly userClass = input<ClassValue>('', { alias: 'class' });
	protected readonly computedClass = computed(() => hlm('' +
		'mt-auto flex flex-col gap-2 p-4', this.userClass()
	));
}
