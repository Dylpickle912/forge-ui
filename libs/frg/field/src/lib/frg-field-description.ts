import { Directive, effect, EffectRef, inject, input, OnDestroy } from '@angular/core';
import { OreFieldA11yService } from '@forge-ui/ore/field';
import { classes } from '@forge-ui/frg/utils';

@Directive({
	selector: '[frgFieldDescription],frg-field-description',
	host: {
		'data-slot': 'field-description',
		'[attr.id]': 'id()',
	},
})
export class FrgFieldDescription implements OnDestroy {
	private static _id = 0;

	private readonly _a11y = inject(OreFieldA11yService, { optional: true, host: true });

	public readonly id = input<string>(`frg-field-description-${FrgFieldDescription._id++}`);

	private _registeredId?: string;

	private readonly _cleanup: EffectRef | null = this._a11y
		? effect(() => {
				const a11y = this._a11y;
				if (!a11y) return;

				const id = this.id();
				if (this._registeredId && this._registeredId !== id) {
					a11y.unregisterDescription(this._registeredId);
				}

				if (this._registeredId !== id) {
					a11y.registerDescription(id);
					this._registeredId = id;
				}
			})
		: null;

	constructor() {
		classes(() => [
			'forge-field-description leading-normal font-normal group-has-data-horizontal/field:text-balance',
			'last:mt-0 nth-last-2:-mt-1',
			'[&>a:hover]:text-primary [&>a]:underline [&>a]:underline-offset-4',
		]);
	}

	ngOnDestroy() {
		this._cleanup?.destroy();

		if (this._registeredId) {
			this._a11y?.unregisterDescription(this._registeredId);
		}
	}
}
