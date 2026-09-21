import { computed, Directive, input } from '@angular/core';
import { ClassValue } from 'clsx';
import { hlm } from '../../../helpers/hlm';

@Directive({
	selector: '[hlmSidebarGroup],hlm-sidebar-group',
	host: {
		'attr.data-slot': 'sidebar-group',
		'attr.data-sidebar': 'group',
		'[class]': 'computedClass()',
	}
})
export class HlmSidebarGroup {
	public readonly userClass = input<ClassValue>('', { alias: 'class' });
	protected readonly computedClass = computed(() => hlm(
		'relative flex w-full min-w-0 flex-col',
		this.userClass(),
	));
}
