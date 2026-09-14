import type { BooleanInput } from '@angular/cdk/coercion';
import {
	booleanAttribute,
	computed,
	Directive,
	effect,
	forwardRef,
	inject,
	input,
	linkedSignal,
	model,
	signal,
	untracked,
} from '@angular/core';
import { type ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';
import { OreFieldControl } from '@forge-ui/ore/field';
import { ChangeFn, TouchFn } from '@forge-ui/ore/forms';
import { OrePopover } from '@forge-ui/ore/popover';
import { clamp, contrastColor, hexToHsva, hsvaToHex, hsvToRgb } from './color-utils';
import { type OreColorPickerBase, provideOreColorPickerBase } from './ore-color-picker.token';

export const ORE_COLOR_PICKER_VALUE_ACCESSOR = {
	provide: NG_VALUE_ACCESSOR,
	useExisting: forwardRef(() => OreColorPicker),
	multi: true,
};

/**
 * Headless full-HSV colour picker. Owns the colour as HSVA signals and exposes a hex `value` model,
 * driving an optional `OrePopover` for its panel. Wire the `-area`, `-hue`, `-alpha`, `-input` and
 * `-trigger` primitives inside it. Also a `ControlValueAccessor` (hex string).
 */
@Directive({
	selector: '[oreColorPicker]',
	exportAs: 'oreColorPicker',
	providers: [ORE_COLOR_PICKER_VALUE_ACCESSOR, provideOreColorPickerBase(OreColorPicker)],
	hostDirectives: [OreFieldControl],
})
export class OreColorPicker implements OreColorPickerBase, ControlValueAccessor {
	private readonly _fieldControl = inject(OreFieldControl, { optional: true });
	private readonly _orePopover = inject(OrePopover, { optional: true });

	public readonly controlState = this._fieldControl?.controlState;

	/** Whether the picker is disabled. */
	public readonly disabled = input<boolean, BooleanInput>(false, { transform: booleanAttribute });
	private readonly _disabled = linkedSignal(this.disabled);
	public readonly disabledState = this._disabled.asReadonly();

	/** The colour as a hex string (`#rrggbb` or `#rrggbbaa` when alpha < 1). */
	public readonly value = model<string | null>(null);

	private readonly _h = signal(0);
	private readonly _s = signal(1);
	private readonly _v = signal(1);
	private readonly _a = signal(1);

	public readonly hue = this._h.asReadonly();
	public readonly saturation = this._s.asReadonly();
	public readonly brightness = this._v.asReadonly();
	public readonly alpha = this._a.asReadonly();

	public readonly hex = computed(() => hsvaToHex({ h: this._h(), s: this._s(), v: this._v(), a: this._a() }));

	public readonly hueColor = computed(() => {
		const { r, g, b } = hsvToRgb(this._h(), 1, 1);
		return `rgb(${r}, ${g}, ${b})`;
	});

	public readonly thumbColor = computed(() => contrastColor(this._h(), this._s(), this._v()));

	public readonly isExpanded = computed(() => this._orePopover?.stateComputed() === 'open');

	private _onChange?: ChangeFn<string | null>;
	private _onTouched?: TouchFn;

	constructor() {
		this._orePopover?.closed.subscribe(() => this._onTouched?.());

		// HSVA -> value model (keeps [(value)] in sync without an onChange echo).
		effect(() => {
			const hex = this.hex();
			untracked(() => {
				if (this.value() !== hex) this.value.set(hex);
			});
		});

		// External value -> HSVA (e.g. a [(value)] binding changed outside the picker).
		effect(() => {
			const next = this.value();
			untracked(() => {
				if (next && next !== this.hex()) this._applyHex(next);
			});
		});
	}

	private _applyHex(hex: string): boolean {
		const hsva = hexToHsva(hex);
		if (!hsva) return false;
		this._h.set(hsva.h);
		this._s.set(hsva.s);
		this._v.set(hsva.v);
		this._a.set(hsva.a);
		return true;
	}

	private _commit(): void {
		this._onChange?.(this.hex());
	}

	public setHue(hue: number): void {
		if (this._disabled()) return;
		this._h.set(clamp(hue, 0, 360));
		this._commit();
	}

	public setSaturationBrightness(saturation: number, brightness: number): void {
		if (this._disabled()) return;
		this._s.set(clamp(saturation, 0, 1));
		this._v.set(clamp(brightness, 0, 1));
		this._commit();
	}

	public setAlpha(alpha: number): void {
		if (this._disabled()) return;
		this._a.set(clamp(alpha, 0, 1));
		this._commit();
	}

	public setHex(hex: string): boolean {
		if (this._disabled()) return false;
		const ok = this._applyHex(hex);
		if (ok) this._commit();
		return ok;
	}

	public open(): void {
		if (this._disabled() || this.isExpanded()) return;
		this._orePopover?.open();
	}

	public close(): void {
		if (!this.isExpanded()) return;
		this._orePopover?.close();
	}

	public toggle(): void {
		this.isExpanded() ? this.close() : this.open();
	}

	/** CONTROL VALUE ACCESSOR */
	public writeValue(value: string | null): void {
		if (value) this._applyHex(value);
		this.value.set(value);
	}

	public registerOnChange(fn: ChangeFn<string | null>): void {
		this._onChange = fn;
	}

	public registerOnTouched(fn: TouchFn): void {
		this._onTouched = fn;
	}

	public setDisabledState(isDisabled: boolean): void {
		this._disabled.set(isDisabled);
	}
}
