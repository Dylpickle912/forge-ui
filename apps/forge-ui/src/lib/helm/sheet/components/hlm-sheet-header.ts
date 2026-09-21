import { Component, computed, input } from '@angular/core';
import { ClassValue } from 'clsx';
import { hlm } from '../../../helpers/hlm';

@Component({
	selector: 'hlm-sheet-header',
	template: '<ng-content />',
	host: {
		'[class]': 'computedClass()'
	}
})
export class HlmSheetHeader {
	public readonly userClass = input<ClassValue>('', { alias: 'class' });
	protected readonly computedClass = computed(() => hlm('flex flex-col gap-1.5 p-4', this.userClass()));
}
