import { inject, Injectable } from '@angular/core';
import { OreDialogService } from '@forge-ui/ore/dialog';
import { type Observable } from 'rxjs';
import { filter, map, take } from 'rxjs/operators';
import { type ConfirmationConfig, ORE_CONFIRMATION_DEFAULTS } from './ore-confirmation-token';

/**
 * Opens a confirmation dialog and returns an observable that emits `true` **only** when the user
 * confirms, then completes. Cancelling or dismissing completes the stream with no emission.
 *
 * ```ts
 * this.confirmation.confirm({ title: 'Delete file?', confirmColor: 'danger' })
 *   .subscribe(() => this.delete()); // runs only on confirm
 * ```
 *
 * A dialog body component must be configured — via `provideOreConfirmationDefaults({ component })`,
 * the `frg` helper `provideFrgConfirmation()`, or per-call `config.component`.
 */
@Injectable({ providedIn: 'root' })
export class OreConfirmationService {
	private readonly _dialog = inject(OreDialogService);
	private readonly _defaults = inject(ORE_CONFIRMATION_DEFAULTS);

	public confirm(config: ConfirmationConfig = {}): Observable<true> {
		const merged: ConfirmationConfig = { ...this._defaults, ...config };
		const component = merged.component;

		if (!component) {
			throw new Error(
				'OreConfirmationService: no confirmation dialog component configured. ' +
					'Provide one via provideOreConfirmationDefaults({ component }), provideFrgConfirmation(), or config.component.',
			);
		}

		const ref = this._dialog.open<ConfirmationConfig, boolean>(component, undefined, merged, {
			role: 'alertdialog',
			...merged.dialogOptions,
		});

		return ref.closed$.pipe(
			filter((result): result is true => result === true),
			map(() => true as const),
			take(1),
		);
	}
}
