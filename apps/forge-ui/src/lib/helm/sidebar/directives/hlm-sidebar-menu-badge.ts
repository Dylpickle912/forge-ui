import { computed, Directive, input } from '@angular/core';
import { ClassValue } from 'clsx';
import { hlm } from '../../../helpers/hlm';

@Directive({
	selector: '[hlmSidebarMenuBadge],hlm-sidebar-menu-badge',
	host: {
		'attr.data-slot': 'sidebar-menu-badge',
		'attr.data-sidebar': 'menu-badge',
		'[class]': 'computedClass()',
	}
})
export class HlmSidebarMenuBadge {
	public readonly userClass = input<ClassValue>('', { alias: 'class' });
	protected readonly computedClass = computed(() => hlm(
		'text-pulsar-text-color-default pointer-events-none absolute right-1 flex h-5 min-w-5 items-center justify-center rounded-pulsar-default px-1 text-xs font-medium tabular-nums select-none',
		'peer-hover/menu-button:text-pulsar-text-color-default peer-data-[active=true]/menu-button:text-pulsar-text-color-default',
		'peer-data-[size=sm]/menu-button:top-1',
		'peer-data-[size=default]/menu-button:top-1.5',
		'peer-data-[size=lg]/menu-button:top-2.5',
		'peer-data-[collapsible=icon]:hidden',
		this.userClass(),
	));
}
