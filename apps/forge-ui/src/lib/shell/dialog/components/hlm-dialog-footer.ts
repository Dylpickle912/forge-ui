import { Component, computed, input } from '@angular/core';
import { CorDialogFooter } from '../../../engine';
import { ClassValue } from 'clsx';
import { hlm } from '../../../helpers/hlm';

@Component({
	selector: 'hlm-dialog-footer',
	template: '<ng-content />',
	host: {
		'[class]': 'computedClass()',
	},
	hostDirectives: [CorDialogFooter],
})
export class HlmDialogFooter {
	public readonly userClass = input<ClassValue>('', { alias: 'class' });
	protected readonly computedClass = computed(() => hlm('hlm-dialog-footer', 'flex flex-col-reverse gap-2 sm:flex-row sm:justify-end shrink-0 p-3', this.userClass()));
}
