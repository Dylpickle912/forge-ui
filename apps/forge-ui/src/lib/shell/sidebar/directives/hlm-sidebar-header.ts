import { computed, Directive, input } from '@angular/core';
import { ClassValue } from 'clsx';
import { hlm } from '../../../helpers/hlm';

@Directive({
	selector: '[hlmSidebarHeader],hlm-sidebar-header',
	host: {
		'attr.data-slot': 'sidebar-header',
		'attr.data-sidebar': 'header',
		'[class]': 'computedClass()',
	}
})
export class HlmSidebarGroupHeader {
	public readonly userClass = input<ClassValue>('', { alias: 'class' });
	protected readonly computedClass = computed(() => hlm(
		'flex flex-col gap-2 p-2',
		this.userClass(),
	));
}
