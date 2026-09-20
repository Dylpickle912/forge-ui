import { computed, Directive, input } from '@angular/core';
import { ClassValue } from 'clsx';
import { hlm } from '../../../helpers/hlm';

@Directive({
	selector: 'div[hlmSidebarGroupLabel],button[hlmSidebarGroupLabel]',
	host: {
		'attr.data-slot': 'sidebar-group-label',
		'attr.data-sidebar': 'group-label',
		'[class]': 'computedClass()',
	}
})
export class HlmSidebarGroupLabel {
	public readonly userClass = input<ClassValue>('', { alias: 'class' });
	protected readonly computedClass = computed(() => hlm(
		'text-pulsar-text-color-subtle outline-pulsar-primary flex h-8 shrink-0 items-center rounded-pulsar-default px-2 text-xs font-medium transition-[margin,opa] duration-200 ease-linear focus-visible:outline-2',
		'group-data-[collapsible=icon]:-mt-8 group-data-[collapsible=icon]:opacity-0 group-data-[collapsible=icon]:-z-1',
		this.userClass(),
	));
}
