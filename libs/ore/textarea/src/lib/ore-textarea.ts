import { BooleanInput } from '@angular/cdk/coercion';
import { booleanAttribute, computed, Directive, inject, input } from '@angular/core';
import { OreFieldControl, provideOreLabelable } from '@forge-ui/ore/field';

@Directive({
	selector: '[oreTextarea]',
	providers: [provideOreLabelable(OreTextarea)],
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
export class OreTextarea {
	private static _id = 0;

	private readonly _fieldControl = inject(OreFieldControl, { optional: true });

	/** The id of the textarea. */
	public readonly id = input<string | undefined>(`ore-textarea-${++OreTextarea._id}`);

	/** Whether to force the textarea into an invalid state. */
	public readonly forceInvalid = input<boolean, BooleanInput>(false, { transform: booleanAttribute });

	public readonly labelableId = this.id;

	protected readonly _ariaInvalid = this._fieldControl?.invalid;
	protected readonly _touched = this._fieldControl?.touched;
	protected readonly _dirty = this._fieldControl?.dirty;
	protected readonly _forgeInvalid = computed(() => this.forceInvalid() || this._fieldControl?.forgeInvalid());
}
