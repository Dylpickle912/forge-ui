import { computed, Directive, input } from '@angular/core';
import { ClassValue } from 'clsx';
import { hlm } from '../../../helpers/hlm';

@Directive({
	selector: 'main[hlmSidebarInset]',
	host: {
		'attr.data-slot': 'sidebar-inset',
		'attr.data-sidebar': 'inset',
		'[class]': 'computedClass()',
	}
})
export class HlmSidebarInset {
	public readonly userClass = input<ClassValue>('', { alias: 'class' });
	protected readonly computedClass = computed(() => hlm(
		'bg-pulsar-background-color-default relative flex w-full flex-1 flex-col',
		'md:peer-data-[variant=inset]:m-2 md:peer-data-[variant=inset]:ml-0 md:peer-data-[variant=inset]:rounded-xl md:peer-data-[variant=inset]:shadow-sm md:peer-data-[variant=inset]:peer-data-[state=collapsed]:ml-2',
		this.userClass(),
	));
}
