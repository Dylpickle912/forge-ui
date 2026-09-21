import { booleanAttribute, computed, Directive, input } from '@angular/core';
import { ClassValue } from 'clsx';
import { hlm } from '../../../helpers/hlm';
import { cva } from 'class-variance-authority';
import { BooleanInput } from '@angular/cdk/coercion';

const sidebarMenuButtonVariants = cva(
	'peer/menu-button outline-forge-primary hover:bg-forge-core-inverse/5 hover:text-forge-text-color-primary active:bg-forge-core-inverse/5 active:text-forge-text-color-default data-[active=true]:bg-forge-core-inverse/5 data-[active=true]:text-forge-text-color-default data-[state=open]:hover:bg-forge-core-inverse/5 data-[state=open]:hover:text-forge-text-color-default flex w-full items-center justify-start gap-2 overflow-hidden rounded-forge-default p-2 text-left text-sm transition-[width,height,padding] group-has-[[data-sidebar=menu-action]]/menu-item:pr-8 group-data-[collapsible=icon]:size-8! group-data-[collapsible=icon]:p-2! hover:cursor-pointer focus-visible:outline-2 disabled:pointer-events-none disabled:opacity-50 disabled:hover:cursor-default aria-disabled:pointer-events-none aria-disabled:opacity-50 data-[active=true]:font-medium group-data-[collapsible=icon]:[&>span]:hidden [&>span:last-child]:truncate',
	{
		variants: {
			variant: {
				default: 'hover:bg-forge-core-inverse/5 hover:text-forge-text-color-default',
				outline: 'bg-forge-background-color-default shadow-forge-border-color-default hover:bg-forge-core-inverse/5 hover:text-forge-text-color-default hover:shadow-forge-core-inverse/5'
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
