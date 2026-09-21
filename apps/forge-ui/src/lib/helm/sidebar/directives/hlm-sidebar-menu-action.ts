import { booleanAttribute, computed, Directive, input } from '@angular/core';
import { ClassValue } from 'clsx';
import { hlm } from '../../../helpers/hlm';
import { BooleanInput } from '@angular/cdk/coercion';

@Directive({
	selector: 'button[hlmSidebarMenuAction]',
	host: {
		'attr.data-slot': 'sidebar-menu-action',
		'attr.data-sidebar': 'menu-action',
		'[class]': 'computedClass()',
	}
})
export class HlmSidebarMenuAction {
	public readonly showOnHover = input<boolean, BooleanInput>(false, {
		transform: booleanAttribute,
	});

	public readonly userClass = input<ClassValue>('', { alias: 'class' });
	protected readonly computedClass = computed(() => hlm(
		'text-pulsar-text-color-default outline-pulsar-primary hover:bg-pulsar-core-inverse/5 hover:text-pulsar-text-color-default peer-hover/menu-button:text-pulsar-text-color-default absolute top-1.5 right-1 flex aspect-square w-5 items-center justify-center rounded-pulsar-default p-0 transition-transform hover:cursor-pointer focus-visible:outline-2 disabled:hover:cursor-default',
		'after:absolute after:-inset-2 after:md:hidden',
		'peer-data-[size=sm]/menu-button:top-1',
		'peer-data-[size=default]/menu-button:top-1.5',
		'peer-data-[size=lg]/menu-button:top-2.5',
		'group-data-[collapsible=icon]:hidden',
		this.showOnHover() ? 'peer-data-[active=true]/menu-button:text-pulsar-text-color-default group-focus-within/menu-item:opacity-100 group-hover/menu-item:opacity-100 data-[state=open]:opacity-100 md:opacity-0' : '',
		this.userClass(),
	));
}
