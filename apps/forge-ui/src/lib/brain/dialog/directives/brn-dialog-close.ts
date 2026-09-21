import { Directive, inject, input } from '@angular/core';
import { coerceNumberProperty } from '@angular/cdk/coercion';
import { BrnDialogRef } from '../classes/brn-dialog-ref';

@Directive({
	selector: 'button[brnDialogClose]',
	host: {
		'(click)': 'close()'
	}
})
export class BrnDialogClose<T = undefined> {
	private readonly _brnDialogRef = inject(BrnDialogRef<T>);

	public readonly dialogResult = input<T | undefined, T | undefined | ''>(undefined, {
		alias: 'brnDialogClose',
		transform: (value: T | undefined | '') => (value === '' ? undefined : value),
	});

	public readonly delay = input<number | undefined, number>(undefined, {
		transform: coerceNumberProperty,
	});

	protected close(): void {
		this._brnDialogRef.close(this.dialogResult(), this.delay());
	}
}
