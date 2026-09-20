import { computed, Directive, input } from '@angular/core';
import { ClassValue } from 'clsx';
import { hlm } from '../../../helpers/hlm';

// TODO: Extend ShlInput

@Directive({
	selector: 'input[hlmSidebarInput]',
	host: {
		'attr.data-slot': 'sidebar-input',
		'attr.data-sidebar': 'input',
		'[class]': 'computedClass()',
	}
})
export class HlmSidebarInput {
	public readonly userClass = input<ClassValue>('', { alias: 'class' });
	protected readonly computedClass = computed(() => hlm(
		'w-full shadow-none',
		this.userClass(),
	));
}
