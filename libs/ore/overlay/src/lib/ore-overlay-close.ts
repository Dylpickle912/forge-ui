import { Directive, inject } from '@angular/core';
import { OreOverlayRef } from './ore-overlay-ref';

@Directive({
	selector: 'button[oreOverlayClose]',
	host: {
		'(click)': 'close()',
	},
})
export class OreOverlayClose {
	private readonly _oreOverlayRef = inject(OreOverlayRef);

	public close(): void {
		this._oreOverlayRef.close();
	}
}
