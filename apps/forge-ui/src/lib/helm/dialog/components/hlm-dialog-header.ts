import { Component, computed, input } from '@angular/core';
import { ClassValue } from 'clsx';
import { hlm } from '../../../helpers/hlm';

@Component({
	selector: 'hlm-dialog-header',
	template: '<ng-content />',
	host: {
		'[class]': 'computedClass()',
	},
})
export class HlmDialogHeader {
	public readonly userClass = input<ClassValue>('', { alias: 'class' });
	protected readonly computedClass = computed(() => hlm('hlm-dialog-header', 'flex flex-col gap-2 text-center sm:text-left shrink-0 px-3 pt-5 pb-3', this.userClass()));
}
