import { ChangeDetectionStrategy, Component } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { HlmButton, HlmFormField, HlmInput, HlmLabel } from '@forge-ui';
import { DocsPreview } from '../../shared/docs';

/**
 * A real reactive form. Blur a field while it is empty, or type something invalid, and the
 * helper text becomes the validation message.
 */
@Component({
	selector: 'app-form-field-basic-example',
	changeDetection: ChangeDetectionStrategy.OnPush,
	imports: [ReactiveFormsModule, HlmFormField, HlmInput, HlmLabel, HlmButton, DocsPreview],
	template: `
		<docs-preview>
			<form [formGroup]="form" class="flex w-full max-w-[26rem] flex-col gap-5" (ngSubmit)="submit()">
				<hlm-form-field description="We only use this for sign-in.">
					<label hlmLabel for="ff-email">Email</label>
					<input hlmInput id="ff-email" type="email" formControlName="email" />
				</hlm-form-field>

				<hlm-form-field description="At least 3 characters." [errorMessages]="{ minlength: 'Pick a longer name.' }">
					<label hlmLabel for="ff-name">Display name</label>
					<input hlmInput id="ff-name" formControlName="name" />
				</hlm-form-field>

				<button hlmButton color="primary" type="submit" class="self-start">Create account</button>
			</form>
		</docs-preview>
	`,
})
export class FormFieldBasicExample {
	protected readonly form = new FormGroup({
		email: new FormControl('', [Validators.required, Validators.email]),
		name: new FormControl('', [Validators.required, Validators.minLength(3)]),
	});

	protected submit(): void {
		this.form.markAllAsTouched();
	}
}
