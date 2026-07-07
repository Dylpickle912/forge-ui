import { Directive, effect, ElementRef, inject } from '@angular/core';
import { injectElementSize } from '@forge-ui/ore/core';
import { OreOverlay } from '@forge-ui/ore/overlay';
import { OreComboboxContent } from './ore-combobox-content';
import { injectOreComboboxBase } from './ore-combobox.token';

@Directive({ selector: '[oreComboboxAnchor]' })
export class OreComboboxAnchor {
	private readonly _host = inject(ElementRef, { host: true });
	private readonly _oreOverlay = inject(OreOverlay, { optional: true });

	private readonly _content = inject(OreComboboxContent, { optional: true });

	private readonly _combobox = injectOreComboboxBase();

	private readonly _elementSize = injectElementSize();

	constructor() {
		// skip if it's inside a combobox content
		if (this._content) return;

		this._oreOverlay?.setOrigin(this._host.nativeElement);

		effect(() => {
			const size = this._elementSize();
			if (!size) return;

			this._combobox.updateInputWidth(size.width);
			this._oreOverlay?.updatePosition();
		});
	}
}
