import { computed, Directive, input } from '@angular/core';
import { ClassValue } from 'clsx';
import { hlm } from '../../../helpers/hlm';

@Directive({
	selector: 'li[hlmSidebarMenuSubItem]',
	host: {
		'attr.data-slot': 'sidebar-menu-sub-item',
		'attr.data-sidebar': 'menu-sub-item',
		'[class]': 'computedClass()',
	}
})
export class HlmSidebarMenuSubItem {
	public readonly userClass = input<ClassValue>('', { alias: 'class' });
	protected readonly computedClass = computed(() => hlm(
		'group/menu-sub-item relative',
		this.userClass(),
	));
}
