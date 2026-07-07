import { Directive } from '@angular/core';
import { classes } from '@forge-ui/frg/utils';

@Directive({
	selector: 'ore-switch-thumb[frg],[frgSwitchThumb]',
	host: { 'data-slot': 'switch-thumb' },
})
export class FrgSwitchThumb {
	constructor() {
		classes(() => 'forge-switch-thumb pointer-events-none block ring-0 transition-transform');
	}
}
