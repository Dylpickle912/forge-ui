import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { HlmField, HlmFieldDescription, HlmFieldError, HlmInput, HlmLabel } from '@forge-ui';
import { DocsPreview } from '../../shared/docs';

/**
 * The message replaces the description once the value fails, and is removed from the DOM
 * again when it passes — an always-present alert region announces nothing when it fills.
 */
@Component({
	selector: 'app-field-error-example',
	changeDetection: ChangeDetectionStrategy.OnPush,
	imports: [HlmField, HlmFieldDescription, HlmFieldError, HlmInput, HlmLabel, DocsPreview],
	template: `
		<docs-preview>
			<hlm-field class="w-full max-w-[24rem]">
				<label hlmLabel for="field-email" [color]="invalid() ? 'error' : 'default'">Email</label>
				<input
					hlmInput
					id="field-email"
					type="email"
					[error]="invalid()"
					[value]="value()"
					(input)="onInput($event)"
					aria-describedby="field-email-msg"
				/>
				@if (invalid()) {
					<p hlmFieldError id="field-email-msg">Enter a valid email address.</p>
				} @else {
					<p hlmFieldDescription id="field-email-msg">We only use this for sign-in.</p>
				}
			</hlm-field>
		</docs-preview>
	`,
})
export class FieldErrorExample {
	protected readonly value = signal('not-an-email');
	protected readonly invalid = signal(true);

	protected onInput(event: Event): void {
		const next = (event.target as HTMLInputElement).value;
		this.value.set(next);
		this.invalid.set(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(next));
	}
}
