import { Directive } from '@angular/core';
import { classes } from '@forge-ui/frg/utils';

@Directive({
	selector: 'ore-input-otp[frgInputOtp], ore-input-otp[frg]',
	host: { 'data-slot': 'input-otp' },
})
export class FrgInputOtp {
	constructor() {
		classes(() => 'forge-input-otp flex items-center has-disabled:opacity-50');
	}
}
