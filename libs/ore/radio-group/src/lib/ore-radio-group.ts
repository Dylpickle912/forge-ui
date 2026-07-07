/* eslint-disable @typescript-eslint/no-empty-function */
import { Directionality } from '@angular/cdk/bidi';
import type { BooleanInput } from '@angular/cdk/coercion';
import {
	booleanAttribute,
	computed,
	contentChildren,
	Directive,
	forwardRef,
	inject,
	input,
	linkedSignal,
	output,
} from '@angular/core';
import { type ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';
import { OreFieldControl } from '@forge-ui/ore/field';
import { type ChangeFn, type TouchFn } from '@forge-ui/ore/forms';
import { OreRadio, OreRadioChange } from './ore-radio';
import { provideOreRadioGroupToken } from './ore-radio-group.token';

export const BRN_RADIO_GROUP_CONTROL_VALUE_ACCESSOR = {
	provide: NG_VALUE_ACCESSOR,
	useExisting: forwardRef(() => OreRadioGroup),
	multi: true,
};

@Directive({
	selector: '[oreRadioGroup]',
	providers: [BRN_RADIO_GROUP_CONTROL_VALUE_ACCESSOR, provideOreRadioGroupToken(OreRadioGroup)],
	hostDirectives: [OreFieldControl],
	host: {
		role: 'radiogroup',
		'[dir]': 'direction()',
		'(focusout)': 'onTouched()',
		'[attr.aria-invalid]': '_ariaInvalid() ? "true" : null',
		'[attr.data-invalid]': '_ariaInvalid() ? "true" : null',
		'[attr.data-dirty]': '_dirty() ? "true" : null',
		'[attr.data-touched]': '_touched() ? "true" : null',
		'[attr.data-matches-forge-invalid]': '_forgeInvalid() ? "true" : null',
	},
})
export class OreRadioGroup<T = unknown> implements ControlValueAccessor {
	private readonly _dir = inject(Directionality);
	private readonly _fieldControl = inject(OreFieldControl, { optional: true });
	private static _nextUniqueId = 0;

	protected onChange: ChangeFn<T> = () => {};

	protected onTouched: TouchFn = () => {};

	public readonly name = input<string>(`ore-radio-group-${++OreRadioGroup._nextUniqueId}`);

	/**
	 * The value of the selected radio button.
	 */
	public readonly valueInput = input<T>(undefined, { alias: 'value' });
	public readonly value = linkedSignal(this.valueInput);

	/** Emits when the value changes. */
	public readonly valueChange = output<T>();

	/**
	 * Whether the radio group is disabled.
	 */
	public readonly disabled = input<boolean, BooleanInput>(false, {
		transform: booleanAttribute,
	});

	/**
	 * Whether the radio group should be required.
	 */
	public readonly required = input<boolean, BooleanInput>(false, {
		transform: booleanAttribute,
	});

	/**
	 * The direction of the radio group.
	 */
	public readonly direction = this._dir.valueSignal;

	/**
	 * Event emitted when the group value changes.
	 */
	public readonly change = output<OreRadioChange<T>>();

	/**
	 * The internal disabled state of the radio group.
	 * @internal
	 */
	public readonly disabledState = linkedSignal(() => this.disabled());

	public readonly controlState = this._fieldControl?.controlState;
	protected readonly _ariaInvalid = computed(() => this._fieldControl?.invalid());
	protected readonly _forgeInvalid = computed(() => this._fieldControl?.forgeInvalid());
	protected readonly _dirty = computed(() => this._fieldControl?.dirty());
	protected readonly _touched = computed(() => this._fieldControl?.touched());

	/**
	 * Access the radio buttons within the group.
	 * @internal
	 */
	public readonly radioButtons = contentChildren(OreRadio, { descendants: true });

	writeValue(value: T): void {
		this.value.set(value);
	}

	registerOnChange(fn: ChangeFn<T>): void {
		this.onChange = fn;
	}

	registerOnTouched(fn: TouchFn): void {
		this.onTouched = fn;
	}

	setDisabledState(isDisabled: boolean): void {
		this.disabledState.set(isDisabled);
	}

	/**
	 * Select a radio button.
	 * @internal
	 */
	select(radioButton: OreRadio<T>, value: T): void {
		if (this.value() === value) {
			return;
		}

		this.value.set(value);
		this.valueChange.emit(value);
		this.onChange(value);
		this.change.emit(new OreRadioChange<T>(radioButton, value));
	}
}
