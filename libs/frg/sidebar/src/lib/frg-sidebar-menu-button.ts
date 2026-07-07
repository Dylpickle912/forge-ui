import { type BooleanInput } from '@angular/cdk/coercion';
import { booleanAttribute, computed, Directive, effect, inject, input } from '@angular/core';
import { OreTooltip, OreTooltipPosition, provideOreTooltipDefaultOptions } from '@forge-ui/ore/tooltip';
import {
	DEFAULT_TOOLTIP_CONTENT_CLASSES,
	DEFAULT_TOOLTIP_SVG_CLASS,
	tooltipPositionVariants,
} from '@forge-ui/frg/tooltip';
import { classes, frg } from '@forge-ui/frg/utils';
import { cva } from 'class-variance-authority';
import { FrgSidebarService } from './frg-sidebar.service';
import { injectFrgSidebarConfig } from './frg-sidebar.token';

const sidebarMenuButtonVariants = cva(
	'forge-sidebar-menu-button peer/menu-button group/menu-button flex w-full items-center overflow-hidden outline-hidden disabled:pointer-events-none disabled:opacity-50 aria-disabled:pointer-events-none aria-disabled:opacity-50 [&_ng-icon]:shrink-0 [&_ng-icon]:text-[length:--spacing(4)] [&>span:last-child]:truncate',
	{
		variants: {
			variant: {
				default: 'forge-sidebar-menu-button-variant-default',
				outline: 'forge-sidebar-menu-button-variant-outline',
			},
			size: {
				default: 'forge-sidebar-menu-button-size-default',
				sm: 'forge-sidebar-menu-button-size-sm',
				lg: 'forge-sidebar-menu-button-size-lg',
			},
		},
		defaultVariants: {
			variant: 'default',
			size: 'default',
		},
	},
);

@Directive({
	selector: 'button[frgSidebarMenuButton], a[frgSidebarMenuButton]',
	providers: [
		provideOreTooltipDefaultOptions({
			showDelay: 150,
			hideDelay: 0,
			tooltipContentClasses: DEFAULT_TOOLTIP_CONTENT_CLASSES,
			svgClasses: DEFAULT_TOOLTIP_SVG_CLASS,
			arrowClasses: (position: OreTooltipPosition) => frg(tooltipPositionVariants({ position })),
			position: 'right',
		}),
	],
	hostDirectives: [
		{
			directive: OreTooltip,
			inputs: ['oreTooltip: tooltip'],
		},
	],
	host: {
		'data-slot': 'sidebar-menu-button',
		'data-sidebar': 'menu-button',
		'[attr.data-size]': 'size()',
		'[attr.data-active]': 'isActive()',
		'(click)': 'onClick()',
	},
})
export class FrgSidebarMenuButton {
	private readonly _config = injectFrgSidebarConfig();
	private readonly _sidebarService = inject(FrgSidebarService);
	private readonly _oreTooltip = inject(OreTooltip);

	public readonly variant = input<'default' | 'outline'>('default');
	public readonly size = input<'default' | 'sm' | 'lg'>('default');
	public readonly isActive = input<boolean, BooleanInput>(false, { transform: booleanAttribute });
	public readonly closeMobileSidebarOnClick = input<boolean, BooleanInput>(
		this._config.closeMobileSidebarOnMenuButtonClick,
		{ transform: booleanAttribute },
	);

	protected readonly _isTooltipHidden = computed(
		() => this._sidebarService.state() !== 'collapsed' || this._sidebarService.isMobile(),
	);

	constructor() {
		classes(() => sidebarMenuButtonVariants({ variant: this.variant(), size: this.size() }));
		effect(() => this._oreTooltip.mutableTooltipDisabled.set(this._isTooltipHidden()));
	}

	protected onClick(): void {
		if (this.closeMobileSidebarOnClick()) {
			this._sidebarService.setOpenMobile(false);
		}
	}
}
