import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { HlmInputOtp, HlmLabel } from '@forge-ui';
import { DocsPreview } from '../../shared/docs';

/** A four-box code, alphanumeric entry, the error state and a disabled field. */
@Component({
	selector: 'app-input-otp-states-example',
	changeDetection: ChangeDetectionStrategy.OnPush,
	imports: [HlmInputOtp, HlmLabel, DocsPreview],
	template: `
		<docs-preview layout="grid">
			<div class="flex flex-col gap-1.5">
				<label hlmLabel for="otp-four">Four digits</label>
				<hlm-input-otp id="otp-four" [length]="4" [(value)]="four" ariaLabel="Four-digit code" />
			</div>

			<div class="flex flex-col gap-1.5">
				<label hlmLabel for="otp-alpha">Letters allowed</label>
				<hlm-input-otp
					id="otp-alpha"
					[length]="5"
					[numeric]="false"
					[(value)]="alpha"
					ariaLabel="Five-character recovery code"
				/>
			</div>

			<div class="flex flex-col gap-1.5">
				<label hlmLabel for="otp-error" color="error">Incorrect code</label>
				<hlm-input-otp id="otp-error" [length]="6" [error]="true" [value]="'123456'" ariaLabel="Code" />
				<span class="text-xs text-pulsar-error-text">That code has expired.</span>
			</div>

			<div class="flex flex-col gap-1.5">
				<label hlmLabel for="otp-disabled" disabled>Locked</label>
				<hlm-input-otp id="otp-disabled" [length]="6" disabled [value]="'42'" ariaLabel="Code" />
			</div>
		</docs-preview>
	`,
})
export class InputOtpStatesExample {
	protected readonly four = signal('');
	protected readonly alpha = signal('');
}
