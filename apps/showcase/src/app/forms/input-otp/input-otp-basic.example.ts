import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { HlmInputOtp, HlmLabel } from '@forge-ui';
import { DocsPreview } from '../../shared/docs';

/** Type, paste a six-digit code, or let the OS fill it — all three land in the same field. */
@Component({
	selector: 'app-input-otp-basic-example',
	changeDetection: ChangeDetectionStrategy.OnPush,
	imports: [HlmInputOtp, HlmLabel, DocsPreview],
	template: `
		<docs-preview>
			<div class="flex flex-col items-center gap-3">
				<label hlmLabel for="otp-code">Verification code</label>
				<hlm-input-otp
					id="otp-code"
					[(value)]="code"
					ariaLabel="Six-digit verification code"
					(completed)="onCompleted($event)"
				/>
				<span class="font-mono text-xs text-pulsar-text-color-subtle">
					value = "{{ code() }}"{{ lastCompleted() ? ' · completed: ' + lastCompleted() : '' }}
				</span>
			</div>
		</docs-preview>
	`,
})
export class InputOtpBasicExample {
	protected readonly code = signal('');
	protected readonly lastCompleted = signal('');

	protected onCompleted(value: string): void {
		this.lastCompleted.set(value);
	}
}
