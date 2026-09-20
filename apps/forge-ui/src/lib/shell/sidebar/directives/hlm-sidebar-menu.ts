import { computed, Directive, input } from '@angular/core';
import { ClassValue } from 'clsx';
import { hlm } from '../../../helpers/hlm';

@Directive({
	selector: 'ul[hlmSidebarMenu]',
	host: {
		'attr.data-slot': 'sidebar-menu',
		'attr.data-sidebar': 'menu',
		'[class]': 'computedClass()',
	}
})
export class HlmSidebarMenu {
	public readonly userClass = input<ClassValue>('', { alias: 'class' });
	protected readonly computedClass = computed(() => hlm(
		'flex w-full min-w-0 flex-col gap-1',
		this.userClass(),
	));
}
