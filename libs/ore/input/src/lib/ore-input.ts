import { BooleanInput } from '@angular/cdk/coercion';
import { booleanAttribute, computed, Directive, inject, input } from '@angular/core';
import { OreFieldControl, provideOreLabelable } from '@forge-ui/ore/field';

@Directive({
	selector: '[oreInput]',
	providers: [provideOreLabelable(OreInput)],
	hostDirectives: [OreFieldControl],
	host: {
		'[id]': 'id()',
		'[attr.aria-invalid]': '_ariaInvalid?.() ? "true" : null',
		'[attr.data-invalid]': '_ariaInvalid?.() ? "true" : null',
		'[attr.data-touched]': '_touched?.() ? "true" : null',
		'[attr.data-dirty]': '_dirty?.() ? "true" : null',
		'[attr.data-matches-forge-invalid]': '_forgeInvalid() ? "true" : null',
	},
})
export class OreInput {
	private static _id = 0;

	private readonly _fieldControl = inject(OreFieldControl, { optional: true });

	/** The id of the input. */
	public readonly id = input<string | undefined>(`ore-input-${++OreInput._id}`);

	/** Whether to force the input into an invalid state. */
	public readonly forceInvalid = input<boolean, BooleanInput>(false, { transform: booleanAttribute });

	public readonly labelableId = this.id;

	protected readonly _ariaInvalid = this._fieldControl?.invalid;
	protected readonly _touched = this._fieldControl?.touched;
	protected readonly _dirty = this._fieldControl?.dirty;
	protected readonly _forgeInvalid = computed(() => this.forceInvalid() || this._fieldControl?.forgeInvalid());
}
