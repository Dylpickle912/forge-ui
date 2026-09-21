import { computed, Directive, input } from '@angular/core';
import { ClassValue } from 'clsx';
import { hlm } from '../../../helpers/hlm';

@Directive({
	selector: 'div[hlmSidebarGroupContent]',
	host: {
		'attr.data-slot': 'sidebar-group-content',
		'attr.data-sidebar': 'group-content',
		'[class]': 'computedClass()',
	}
})
export class HlmSidebarGroupContent {
	public readonly userClass = input<ClassValue>('', { alias: 'class' });
	protected readonly computedClass = computed(() => hlm(
		'w-full text-sm',
		this.userClass(),
	));
}
