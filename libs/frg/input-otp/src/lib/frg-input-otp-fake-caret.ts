import { ChangeDetectionStrategy, Component } from '@angular/core';
import { classes } from '@forge-ui/frg/utils';

@Component({
	selector: 'frg-input-otp-fake-caret',
	changeDetection: ChangeDetectionStrategy.OnPush,
	template: `
		<div class="forge-input-otp-caret-line"></div>
	`,
})
export class FrgInputOtpFakeCaret {
	constructor() {
		classes(() => 'forge-input-otp-caret pointer-events-none absolute inset-0 flex items-center justify-center');
	}
}
