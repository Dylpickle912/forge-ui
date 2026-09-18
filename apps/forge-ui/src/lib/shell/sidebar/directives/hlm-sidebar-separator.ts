import { computed, Directive, input } from '@angular/core';
import { ClassValue } from 'clsx';
import { hlm } from '../../../helpers';

@Directive({
	selector: '[hlmSidebarSeparator],hlm-sidebar-separator',
	host: {
		'data-slot': 'sidebar-separator',
		'data-sidebar': 'separator',
		'[class]': 'computedClass()',
	}
})
export class HlmSidebarContent {
	public readonly userClass = input<ClassValue>('', { alias: 'class' });
	protected readonly computedClass = computed(() => hlm(
		'bg-pulsar-border-color-default mx-2 w-auto',
		this.userClass(),
	));
}
