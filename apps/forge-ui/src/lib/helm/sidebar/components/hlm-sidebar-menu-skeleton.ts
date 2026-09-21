import { booleanAttribute, Component, computed, Directive, input } from '@angular/core';
import { ClassValue } from 'clsx';
import { hlm } from '../../../helpers';
import { BooleanInput } from '@angular/cdk/coercion';

@Component({
	selector: 'div[hlmSidebarMenuSkeleton],hlm-sidebar-menu-skeleton',
	host: {
		'attr.data-slot': 'sidebar-menu-skeleton',
		'attr.data-sidebar': 'menu-skeleton',
		'[class]': 'computedClass()',
		'[style.--skeleton-width]': 'width',
	},
	template: `
		Put the hlm-skeleton here.
	`
})
export class HlmSidebarMenuSkeleton {
	public readonly showIcon = input<boolean, BooleanInput>(false, {
		transform: booleanAttribute
	});

	public readonly userClass = input<ClassValue>('', { alias: 'class' });
	protected readonly computedClass = computed(() => hlm(
		'flex h-8 items-center gap-2 rounded-pulsar-default px-2',
		this.userClass(),
	));

	protected readonly width = `${Math.floor(Math.random() * 40) + 50}%`;
}
