import { booleanAttribute, computed, Directive, input } from '@angular/core';
import { ClassValue } from 'clsx';
import { hlm } from '../../../helpers/hlm';
import { BooleanInput } from '@angular/cdk/coercion';

@Directive({
	selector: 'a[hlmSidebarMenuSubButton], button[hlmSidebarMenuSubButton]',
	host: {
		'attr.data-slot': 'sidebar-menu-sub-button',
		'attr.data-sidebar': 'menu-sub-button',
		'[attr.data-active]': 'isActive()',
		'[attr.data-size]': 'size()',
		'[class]': 'computedClass()',
	}
})
export class HlmSidebarMenuSubButton {
	public readonly size = input<'sm' | 'md'>('md');
	public readonly isActive = input<boolean, BooleanInput>(false, {
		transform: booleanAttribute,
	});

	public readonly userClass = input<ClassValue>('', { alias: 'class' });
	protected readonly computedClass = computed(() => hlm(
		'text-pulsar-text-color-default outline-pulsar-primary hover:bg-pulsar-core-inverse/5 hover:text-pulsar-text-color-default active:bg-pulsar-core-inverse/5 active:text-pulsar-text-color-default flex h-7 min-w-0 -translate-x-px items-center gap-2 overflow-hidden rounded-pulsar-default px-3 hover:cursor-pointer focus-visible:outline-2 disabled:pointer-events-none disabled:opacity-50 disabled:hover:cursor-default aria-disabled:pointer-events-none aria-disabled:opacity-50 [&>span:last-child]:truncate',
		'data-[active=true]:bg-pulsar-core-inverse/5 data-[active=true]:text-pulsar-text-color-default',
		this.size() === 'sm' && 'text-xs',
		this.size() === 'md' && 'text-sm',
		'group-data-[collapsible=icon]:hidden',
		this.userClass(),
	));
}
