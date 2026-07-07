import { Directive } from '@angular/core';
import { OreNavigationMenu } from '@forge-ui/ore/navigation-menu';
import { classes } from '@forge-ui/frg/utils';

@Directive({
	selector: 'nav[frgNavigationMenu]',
	hostDirectives: [
		{
			directive: OreNavigationMenu,
			inputs: ['value', 'delayDuration', 'skipDelayDuration', 'orientation', 'openOn'],
			outputs: ['valueChange'],
		},
	],
	host: {
		'data-slot': 'navigation-menu',
	},
})
export class FrgNavigationMenu {
	constructor() {
		classes(
			() => 'forge-navigation-menu group/navigation-menu relative flex max-w-max flex-1 items-center justify-center',
		);
	}
}
