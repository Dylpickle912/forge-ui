import { computed, Directive, input } from '@angular/core';
import { BrnDialogContent } from '../../../brain';
import { ClassValue } from 'clsx';
import { hlm } from '../../../helpers/hlm';

@Directive({
	selector: '[hlmDialogContent],hlm-dialog-content',
	host: {
		'[class]': 'computedClass()',
	},
	hostDirectives: [BrnDialogContent],
})
export class HlmDialogContent {
	public readonly userClass = input<ClassValue>('', { alias: 'class' });
	protected readonly computedClass = computed(() => hlm('hlm-dialog-content', 'flex flex-col w-full h-full overflow-auto px-3 py-1 gap-3', this.userClass()));
}
