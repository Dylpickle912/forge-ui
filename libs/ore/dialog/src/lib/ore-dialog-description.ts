import { Directive, inject } from '@angular/core';
import { OreDialogRef } from './ore-dialog-ref';

@Directive({
	selector: '[oreDialogDescription]',
	host: {
		'[id]': '_id',
	},
})
export class OreDialogDescription {
	private readonly _oreDialogRef = inject(OreDialogRef);
	protected readonly _id = `ore-dialog-description-${this._oreDialogRef.dialogId}`;
}
