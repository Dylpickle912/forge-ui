import { computed, Directive, input } from '@angular/core';
import { ClassValue } from 'clsx';
import { hlm } from '../../../helpers/hlm';

@Directive({
	selector: 'ul[hlmSidebarMenuSub]',
	host: {
		'attr.data-slot': 'sidebar-menu-sub',
		'attr.data-sidebar': 'menu-sub',
		'[class]': 'computedClass()',
	}
})
export class HlmSidebarMenuSub {
	public readonly userClass = input<ClassValue>('', { alias: 'class' });
	protected readonly computedClass = computed(() => hlm(
		'border-pulsar-border-color-default ml-3.5 flex min-w-0 translate-x-px flex-col gap-1 border-l pl-2.5 py-0.5',
		'group-data-[collapsible=icon]:hidden',
		this.userClass(),
	));
}
