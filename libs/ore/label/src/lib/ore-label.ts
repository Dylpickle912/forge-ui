import { computed, Directive, inject, input } from '@angular/core';
import { OreField } from '@forge-ui/ore/field';

@Directive({
	selector: '[oreLabel]',
	host: {
		'[id]': 'id()',
		'[attr.for]': '_for()',
	},
})
export class OreLabel {
	private static _id = 0;

	private readonly _oreField = inject(OreField, { optional: true });

	/** The id of the label. */
	public readonly id = input<string>(`ore-label-${++OreLabel._id}`);

	/** The id of the form control this label is associated with. */
	public readonly for = input<string>();

	protected readonly _for = computed(() => {
		const forValue = this.for();
		if (forValue) return forValue;

		return this._oreField?.labelableId();
	});
}
