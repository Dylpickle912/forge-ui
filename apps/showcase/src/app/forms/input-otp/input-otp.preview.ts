import { ChangeDetectionStrategy, Component } from '@angular/core';
import { DocsPage } from '../../shared/docs';
import { INPUT_OTP_DOC } from './input-otp.api';

/**
 * Routed page for Input OTP. Nothing is implemented yet, so `<docs-page>` renders its
 * scaffold notice; add `input-otp-*.example.ts` files beside this one and project them here
 * as the element comes together.
 */
@Component({
	selector: 'app-input-otp-preview',
	changeDetection: ChangeDetectionStrategy.OnPush,
	imports: [DocsPage],
	template: `
		<docs-page [doc]="doc" />
	`,
})
export class InputOtpPreview {
	protected readonly doc = INPUT_OTP_DOC;
}
