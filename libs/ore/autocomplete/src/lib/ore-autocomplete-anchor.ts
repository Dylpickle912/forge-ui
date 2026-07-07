import { Directive, effect, ElementRef, inject } from '@angular/core';
import { injectElementSize } from '@forge-ui/ore/core';
import { OreOverlay } from '@forge-ui/ore/overlay';
import { injectOreAutocompleteBase } from './ore-autocomplete.token';

@Directive({ selector: '[oreAutocompleteAnchor]' })
export class OreAutocompleteAnchor {
	private readonly _host = inject(ElementRef, { host: true });
	private readonly _oreOverlay = inject(OreOverlay, { optional: true });

	private readonly _autocomplete = injectOreAutocompleteBase();
	private readonly _elementSize = injectElementSize();

	constructor() {
		this._oreOverlay?.setOrigin(this._host.nativeElement);

		effect(() => {
			const size = this._elementSize();
			if (!size) return;

			this._autocomplete.updateInputWidth(size.width);
			this._oreOverlay?.updatePosition();
		});
	}
}
