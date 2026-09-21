import { booleanAttribute, computed, Directive, input } from '@angular/core';
import { ClassValue } from 'clsx';
import { hlm } from '../../../helpers/hlm';
import { cva } from 'class-variance-authority';
import { BooleanInput } from '@angular/cdk/coercion';

const sidebarMenuButtonVariants = cva(
	'peer/menu-button outline-pulsar-primary hover:bg-pulsar-core-inverse/5 hover:text-pulsar-text-color-primary active:bg-pulsar-core-inverse/5 active:text-pulsar-text-color-default data-[active=true]:bg-pulsar-core-inverse/5 data-[active=true]:text-pulsar-text-color-default data-[state=open]:hover:bg-pulsar-core-inverse/5 data-[state=open]:hover:text-pulsar-text-color-default flex w-full items-center justify-start gap-2 overflow-hidden rounded-pulsar-default p-2 text-left text-sm transition-[width,height,padding] group-has-[[data-sidebar=menu-action]]/menu-item:pr-8 group-data-[collapsible=icon]:size-8! group-data-[collapsible=icon]:p-2! hover:cursor-pointer focus-visible:outline-2 disabled:pointer-events-none disabled:opacity-50 disabled:hover:cursor-default aria-disabled:pointer-events-none aria-disabled:opacity-50 data-[active=true]:font-medium group-data-[collapsible=icon]:[&>span]:hidden [&>span:last-child]:truncate',
	{
		variants: {
			variant: {
				default: 'hover:bg-pulsar-core-inverse/5 hover:text-pulsar-text-color-default',
				outline: 'bg-pulsar-background-color-default shadow-pulsar-border-color-default hover:bg-pulsar-core-inverse/5 hover:text-pulsar-text-color-default hover:shadow-pulsar-core-inverse/5'
			},
			size: {
				default: 'h-8 text-sm',
				sm: 'h-7 text-xs',
				lg: 'h-12 text-sm group-data-[collapsible=icon]:p-0!'
			}
		},
		defaultVariants: {
			variant: 'default',
			size: 'default',
		}
	}
);

@Directive({
	selector: 'button[hlmSidebarMenuButton],a[hlmSidebarMenuButton]',
	host: {
		'attr.data-slot': 'sidebar-menu-button',
		'attr.data-sidebar': 'menu-button',
		'[attr.data-size]': 'size()',
		'[attr.data-active]': 'isActive()',
		'[class]': 'computedClass()',
	}
})
export class HlmSidebarMenuButton {
	public readonly variant = input<'default' | 'outline'>('default');
	public readonly size = input<'default' | 'sm' | 'lg'>('default');
	public readonly isActive = input<boolean, BooleanInput>(false, {
		transform: booleanAttribute,
	});

	public readonly userClass = input<ClassValue>('', { alias: 'class' });
	protected readonly computedClass = computed(() => hlm(
		sidebarMenuButtonVariants({ variant: this.variant(), size: this.size() }),
		this.userClass(),
	));
}
