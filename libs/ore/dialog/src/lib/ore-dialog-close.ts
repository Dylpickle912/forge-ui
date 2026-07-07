import { Directive, inject } from '@angular/core';
import { OreDialogRef } from './ore-dialog-ref';

@Directive({
	selector: 'button[oreDialogClose]',
	host: {
		'(click)': 'close()',
	},
})
export class OreDialogClose {
	private readonly _oreDialogRef = inject(OreDialogRef);

	public close(): void {
		this._oreDialogRef.close();
	}
}
