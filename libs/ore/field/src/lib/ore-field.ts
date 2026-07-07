import { BooleanInput } from '@angular/cdk/coercion';
import { booleanAttribute, computed, Directive, input, signal } from '@angular/core';
import { OreFieldA11yService } from './ore-field-aria.service';
import { OreFieldControl } from './ore-field-control';
import { OreLabelable } from './ore-labelable';

@Directive({
	selector: '[oreField],ore-field',
	providers: [OreFieldA11yService],
	host: {
		'[attr.data-invalid]': '_invalid() ? "true" : null',
		'[attr.data-matches-forge-invalid]': '_forgeInvalid() ? "true" : null',
		'[attr.data-touched]': '_touched() ? "true" : null',
		'[attr.data-dirty]': '_dirty() ? "true" : null',
	},
})
export class OreField {
	private readonly _oreFieldControl = signal<OreFieldControl | null>(null);
	private readonly _labelable = signal<OreLabelable | null>(null);

	/** Whether the field is invalid. Overrides the `data-invalid` attribute. */
	public readonly dataInvalid = input<boolean, BooleanInput>(false, {
		transform: booleanAttribute,
		alias: 'data-invalid',
	});

	/**
	 * Whether to force the field into an invalid state, regardless of the form control's state.
	 * Overrides both the `data-invalid` and `data-matches-forge-invalid` attributes.
	 */
	public readonly forceInvalid = input<boolean, BooleanInput>(false, {
		transform: booleanAttribute,
	});

	protected readonly _invalid = computed(() => {
		if (this.forceInvalid() || this.dataInvalid()) return true;

		const control = this._oreFieldControl();
		if (!control || !control.ngControl) return false;

		return control.controlState()?.invalid;
	});

	protected readonly _forgeInvalid = computed(() => {
		return this.forceInvalid() || (this._oreFieldControl()?.controlState()?.forgeInvalid ?? null);
	});

	protected readonly _dirty = computed(() => {
		return this._oreFieldControl()?.controlState()?.dirty ?? null;
	});

	protected readonly _touched = computed(() => {
		return this._oreFieldControl()?.controlState()?.touched ?? null;
	});

	public readonly labelableId = computed(() => this._labelable()?.labelableId());

	public readonly oreFieldControl = this._oreFieldControl.asReadonly();
	public readonly errors = computed(() => this._oreFieldControl()?.errors() ?? null);
	public readonly controlState = computed(() => this._oreFieldControl()?.controlState() ?? null);

	public registerFieldControl(fieldControl: OreFieldControl) {
		if (this._oreFieldControl()) return;
		this._oreFieldControl.set(fieldControl);
	}

	public registerLabelable(labelable: OreLabelable) {
		if (this._labelable()) return;
		this._labelable.set(labelable);
	}

	public unregisterFieldControl(fieldControl: OreFieldControl) {
		if (this._oreFieldControl() !== fieldControl) return;
		this._oreFieldControl.set(null);
	}

	public unregisterLabelable(labelable: OreLabelable) {
		if (this._labelable() !== labelable) return;
		this._labelable.set(null);
	}
}
