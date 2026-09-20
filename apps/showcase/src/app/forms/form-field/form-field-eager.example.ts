import { ChangeDetectionStrategy, Component } from '@angular/core';
import { FormControl, ReactiveFormsModule, Validators } from '@angular/forms';
import { HlmFormField, HlmInput, HlmLabel, HlmTextarea } from '@forge-ui';
import { DocsPreview } from '../../shared/docs';

/**
 * Left waits for touched or dirty; right reports immediately. Both start empty and invalid —
 * only the eager one says so before you have done anything.
 */
@Component({
	selector: 'app-form-field-eager-example',
	changeDetection: ChangeDetectionStrategy.OnPush,
	imports: [ReactiveFormsModule, HlmFormField, HlmInput, HlmTextarea, HlmLabel, DocsPreview],
	template: `
		<docs-preview layout="grid">
			<hlm-form-field description="Waits until you have touched it.">
				<label hlmLabel for="ff-lazy">Patient</label>
				<input hlmInput id="ff-lazy" [formControl]="lazy" />
			</hlm-form-field>

			<hlm-form-field eager description="Reports straight away.">
				<label hlmLabel for="ff-eager">Eager</label>
				<input hlmInput id="ff-eager" [formControl]="eager" />
			</hlm-form-field>

			<hlm-form-field
				class="col-span-full"
				description="Works with any control that binds to a form."
				[errorMessages]="{ maxlength: 'Keep the summary under 40 characters.' }"
			>
				<label hlmLabel for="ff-summary">Summary</label>
				<textarea hlmTextarea id="ff-summary" rows="2" [formControl]="summary"></textarea>
			</hlm-form-field>
		</docs-preview>
	`,
})
export class FormFieldEagerExample {
	protected readonly lazy = new FormControl('', [Validators.required]);
	protected readonly eager = new FormControl('', [Validators.required]);
	protected readonly summary = new FormControl('This summary is comfortably longer than forty characters.', [
		Validators.maxLength(40),
	]);
}
