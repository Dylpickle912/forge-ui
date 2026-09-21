import {
	booleanAttribute,
	ChangeDetectionStrategy,
	Component,
	computed,
	contentChild,
	effect,
	ElementRef,
	input,
	signal,
} from '@angular/core';
import { BooleanInput } from '@angular/cdk/coercion';
import { NgControl } from '@angular/forms';
import { type ClassValue } from 'clsx';
import {
	BrnErrorMessages,
	injectBrnFormFieldErrors,
	resolveErrorMessage,
} from '../../../brain/form-field/brn-form-field-errors';
import { BRN_FORM_FIELD_STATE } from '../../../brain/form-field/brn-form-field-state';
import { HlmField, type FieldVariants } from '../../field/components/hlm-field';
import { hlm } from '../../../helpers/hlm';

let nextId = 0;

/**
 * Field, wired to the Angular control projected into it.
 *
 * Project a label and a control bound with `formControlName` / `formControl` / `ngModel`, and
 * this owns the parts nobody should repeat per field: the text under the control, whether it
 * reads as help or as an error, and turning the failed validator into a sentence.
 *
 * It publishes that state through {@link BRN_FORM_FIELD_STATE} rather than writing ARIA onto
 * the control itself — the control keeps ownership of its own attributes, so there is exactly
 * one writer for each.
 *
 * The message waits for the control to be touched or dirty. Telling someone they got it wrong
 * before they have typed anything is noise; set `eager` when the form has already been
 * submitted once and you do want it immediately.
 *
 * `description` is an input rather than a projected slot because the description and the error
 * share one element — the one `aria-describedby` points at — and its content swaps.
 */
@Component({
	selector: 'hlm-form-field',
	changeDetection: ChangeDetectionStrategy.OnPush,
	imports: [HlmField],
	host: {
		'[class]': 'computedClass()',
	},
	providers: [
		{
			provide: BRN_FORM_FIELD_STATE,
			useExisting: HlmFormField,
		},
	],
	template: `
		<hlm-field [orientation]="orientation()">
			<ng-content />

			@if (message() || description()) {
				<p [id]="messageId" [attr.role]="message() ? 'alert' : null" [class]="messageClass()">
					{{ message() ?? description() }}
				</p>
			}
		</hlm-field>
	`,
})
export class HlmFormField {
	private readonly _control = contentChild(NgControl);
	private readonly _controlEl = contentChild(NgControl, { read: ElementRef });
	private readonly _defaults = injectBrnFormFieldErrors();

	protected readonly messageId = `hlm-form-field-${nextId++}`;

	public readonly orientation = input<FieldVariants['orientation']>('vertical');
	/** Helper text shown while the control is valid. */
	public readonly description = input<string>('');
	/** Wording for this field only, merged over the injected defaults. */
	public readonly errorMessages = input<BrnErrorMessages>({});
	/** Show the message as soon as the value fails, without waiting for touched or dirty. */
	public readonly eager = input<boolean, BooleanInput>(false, { transform: booleanAttribute });

	public readonly userClass = input<ClassValue>('', { alias: 'class' });
	protected readonly computedClass = computed(() => hlm('block', this.userClass()));

	/**
	 * Angular mutates the control object in place and `touched` is not observable, so there is
	 * nothing to derive from directly — anything that should recompute the message bumps this.
	 */
	private readonly _revision = signal(0);

	protected readonly message = computed(() => {
		this._revision();

		const control = this._control()?.control;
		if (!control || control.valid) return null;
		if (!this.eager() && !control.touched && !control.dirty) return null;

		return resolveErrorMessage(control.errors, { ...this._defaults, ...this.errorMessages() });
	});

	protected readonly messageClass = computed(() =>
		hlm('text-xs leading-relaxed', this.message() ? 'text-pulsar-error-text' : 'text-pulsar-text-color-subtle'),
	);

	/** Published to the projected control through BRN_FORM_FIELD_STATE. */
	public readonly invalid = computed(() => this.message() !== null);
	public readonly describedBy = computed(() => (this.message() || this.description() ? this.messageId : null));

	constructor() {
		// Status covers validity; blur covers touched, which has no stream of its own.
		effect((onCleanup) => {
			const control = this._control()?.control;
			const el = this._controlEl()?.nativeElement as HTMLElement | undefined;
			if (!control || !el) return;

			const bump = () => this._revision.update((n) => n + 1);
			const sub = control.statusChanges.subscribe(bump);
			el.addEventListener('blur', bump, true);

			onCleanup(() => {
				sub.unsubscribe();
				el.removeEventListener('blur', bump, true);
			});
		});
	}
}
