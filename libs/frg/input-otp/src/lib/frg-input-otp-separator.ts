import { ChangeDetectionStrategy, Component } from '@angular/core';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { lucideMinus } from '@ng-icons/lucide';
import { classes } from '@forge-ui/frg/utils';

@Component({
	selector: 'frg-input-otp-separator',
	imports: [NgIcon],
	providers: [provideIcons({ lucideMinus })],
	changeDetection: ChangeDetectionStrategy.OnPush,
	host: {
		role: 'separator',
		'data-slot': 'input-otp-separator',
	},
	template: `
		<ng-icon name="lucideMinus" />
	`,
})
export class FrgInputOtpSeparator {
	constructor() {
		classes(() => 'forge-input-otp-separator flex items-center');
	}
}
