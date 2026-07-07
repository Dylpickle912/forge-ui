import { Directive, input } from '@angular/core';
import { classes } from '@forge-ui/frg/utils';
import { injectFrgSidebarConfig } from './frg-sidebar.token';

@Directive({
	selector: '[frgSidebarWrapper],frg-sidebar-wrapper',
	host: {
		'data-slot': 'sidebar-wrapper',
		'[style.--sidebar-width]': 'sidebarWidth()',
		'[style.--sidebar-width-icon]': 'sidebarWidthIcon()',
	},
})
export class FrgSidebarWrapper {
	private readonly _config = injectFrgSidebarConfig();

	public readonly sidebarWidth = input<string>(this._config.sidebarWidth);
	public readonly sidebarWidthIcon = input<string>(this._config.sidebarWidthIcon);

	constructor() {
		classes(() => 'group/sidebar-wrapper has-data-[variant=inset]:bg-sidebar flex min-h-svh w-full');
	}
}
