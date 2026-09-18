import { Directive, inject, input } from '@angular/core';
import { coerceNumberProperty } from '@angular/cdk/coercion';
import { CorDialogRef } from '../classes/cor-dialog-ref';

@Directive({
	selector: 'button[corDialogClose]',
	host: {
		'(click)': 'close()'
	}
})
export class CorDialogClose<T = undefined> {
	private readonly _corDialogRef = inject(CorDialogRef<T>);

	public readonly dialogResult = input<T | undefined, T | undefined | ''>(undefined, {
		alias: 'corDialogClose',
		transform: (value: T | undefined | '') => (value === '' ? undefined : value),
	});

	public readonly delay = input<number | undefined, number>(undefined, {
		transform: coerceNumberProperty,
	});

	protected close(): void {
		this._corDialogRef.close(this.dialogResult(), this.delay());
	}
}
