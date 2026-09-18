import { computed, Directive, input } from '@angular/core';
import { ClassValue } from 'clsx';
import { hlm } from '../../../helpers/hlm';

@Directive({
	selector: 'li[hlmSidebarMenuItem]',
	host: {
		'attr.data-slot': 'sidebar-menu-item',
		'attr.data-sidebar': 'menu-item',
		'[class]': 'computedClass()',
	}
})
export class HlmSidebarMenuItem {
	public readonly userClass = input<ClassValue>('', { alias: 'class' });
	protected readonly computedClass = computed(() => hlm(
		'group/menu-item relative',
		this.userClass(),
	));
}
