import { computed, Directive, input } from '@angular/core';
import { ClassValue } from 'clsx';
import { hlm } from '../../../helpers/hlm';

@Directive({
	selector: 'button[hlmSidebarGroupAction]',
	host: {
		'attr.data-slot': 'sidebar-group-action',
		'attr.data-sidebar': 'group-action',
		'[class]': 'computedClass()',
	}
})
export class HlmSidebarGroupAction {
	public readonly userClass = input<ClassValue>('', { alias: 'class' });
	protected readonly computedClass = computed(() => hlm(
		'text-pulsar-text-color-default outline-pulsar-primary hover:bg-pulsar-core-inverse/5 hover:text-pulsar-text-color-default absolute top-3.5 right-3 flex aspect-square w-5 items-center justify-center rounded-pulsar-default p-0 transition-transform hover:cursor-pointer focus-visible:outline-2 disabled:hover:cursor-default',
		'after:absolute after:-inset-2 after:md:hidden',
		'group-data-[collapsible=icon]:hidden',
		this.userClass(),
	));
}
