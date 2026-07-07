import { Directive } from '@angular/core';
import { classes } from '@forge-ui/frg/utils';

@Directive({
	selector: '[frgInputOtpGroup],frg-input-otp-group',
	host: { 'data-slot': 'input-otp-group' },
})
export class FrgInputOtpGroup {
	constructor() {
		classes(() => 'forge-input-otp-group flex items-center');
	}
}
