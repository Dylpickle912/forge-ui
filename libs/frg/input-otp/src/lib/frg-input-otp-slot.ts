import type { NumberInput } from '@angular/cdk/coercion';
import { ChangeDetectionStrategy, Component, input, numberAttribute } from '@angular/core';
import { OreInputOtpSlot } from '@forge-ui/ore/input-otp';
import { classes } from '@forge-ui/frg/utils';
import { FrgInputOtpFakeCaret } from './frg-input-otp-fake-caret';

@Component({
	selector: 'frg-input-otp-slot',
	imports: [OreInputOtpSlot, FrgInputOtpFakeCaret],
	changeDetection: ChangeDetectionStrategy.OnPush,
	host: { 'data-slot': 'input-otp-slot' },
	template: `
		<ore-input-otp-slot [index]="index()">
			<frg-input-otp-fake-caret />
		</ore-input-otp-slot>
	`,
})
export class FrgInputOtpSlot {
	/** The index of the slot to render the char or a fake caret */
	public readonly index = input.required<number, NumberInput>({ transform: numberAttribute });

	constructor() {
		classes(
			() =>
				'forge-input-otp-slot relative flex items-center justify-center has-[ore-input-otp-slot[data-active="true"]]:z-10',
		);
	}
}
