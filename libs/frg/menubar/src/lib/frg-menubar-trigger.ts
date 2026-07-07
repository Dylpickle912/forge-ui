import { type BooleanInput } from '@angular/cdk/coercion';
import { CdkMenuItem, CdkMenuTrigger } from '@angular/cdk/menu';
import { booleanAttribute, computed, Directive, effect, forwardRef, inject, input } from '@angular/core';
import { createMenuPosition, MENU_SIDE, type MenuAlign, type MenuSide } from '@forge-ui/ore/core';
import { classes } from '@forge-ui/frg/utils';
import { injectFrgMenubarConfig } from './frg-menubar-token';

@Directive({
	selector: 'button[frgMenubarTrigger]',
	providers: [{ provide: MENU_SIDE, useExisting: forwardRef(() => FrgMenubarTrigger) }],
	hostDirectives: [
		{
			directive: CdkMenuItem,
			inputs: ['cdkMenuItemDisabled: disabled'],
		},
		{
			directive: CdkMenuTrigger,
			inputs: ['cdkMenuTriggerFor: frgMenubarTrigger', 'cdkMenuTriggerData: frgMenubarTriggerData'],
			outputs: ['cdkMenuOpened: frgDropdownMenuOpened', 'cdkMenuClosed: frgDropdownMenuClosed'],
		},
	],
	host: {
		'data-slot': 'menubar-trigger',
		'[disabled]': 'disabled() ',
		'[attr.data-disabled]': 'disabled() ? "" : null',
	},
})
export class FrgMenubarTrigger {
	private readonly _cdkTrigger = inject(CdkMenuTrigger, { host: true });
	private readonly _config = injectFrgMenubarConfig();

	public readonly disabled = input<boolean, BooleanInput>(false, { transform: booleanAttribute });

	public readonly align = input<MenuAlign>(this._config.align);
	public readonly side = input<MenuSide>(this._config.side);

	private readonly _menuPosition = computed(() => createMenuPosition(this.align(), this.side()));

	constructor() {
		// CDK sets transform-origin on the menu content (a shared frg-dropdown-menu) from the resolved
		// position; the content reads it to animate from the anchored corner and to derive its data-side.
		// Cast tolerates @angular/cdk < 21.2 (we still support >=21.0), where the property is absent and
		// the assignment is a harmless no-op.
		(this._cdkTrigger as { transformOriginSelector?: string }).transformOriginSelector = '[data-slot="dropdown-menu"]';

		effect(() => {
			this._cdkTrigger.menuPosition = this._menuPosition();
		});

		classes(
			() =>
				'forge-menubar-trigger flex items-center outline-hidden select-none data-disabled:pointer-events-none data-disabled:opacity-50',
		);
	}
}
