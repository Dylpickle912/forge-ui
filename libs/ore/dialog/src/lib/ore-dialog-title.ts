import { Directive, inject } from '@angular/core';
import { OreDialogRef } from './ore-dialog-ref';

@Directive({
	selector: '[oreDialogTitle]',
	host: {
		'[id]': '_id',
	},
})
export class OreDialogTitle {
	private readonly _oreDialogRef = inject(OreDialogRef);
	protected readonly _id = `ore-dialog-title-${this._oreDialogRef.dialogId}`;
}
