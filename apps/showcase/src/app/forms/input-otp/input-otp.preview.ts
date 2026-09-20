import { ChangeDetectionStrategy, Component } from '@angular/core';
import { DocsPage, DocsSection } from '../../shared/docs';
import { INPUT_OTP_DOC } from './input-otp.api';
import { InputOtpBasicExample } from './input-otp-basic.example';
import { InputOtpStatesExample } from './input-otp-states.example';

/** Routed page for Input OTP: the examples here, then everything from `input-otp.api.ts`. */
@Component({
	selector: 'app-input-otp-preview',
	changeDetection: ChangeDetectionStrategy.OnPush,
	imports: [DocsPage, DocsSection, InputOtpBasicExample, InputOtpStatesExample],
	template: `
		<docs-page [doc]="doc">
			<app-input-otp-basic-example />

			<docs-section heading="length, characters & states">
				<app-input-otp-states-example />
			</docs-section>
		</docs-page>
	`,
})
export class InputOtpPreview {
	protected readonly doc = INPUT_OTP_DOC;
}
