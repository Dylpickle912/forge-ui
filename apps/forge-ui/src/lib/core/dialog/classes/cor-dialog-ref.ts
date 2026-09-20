import { Subject } from 'rxjs';
import { computed, Signal, WritableSignal } from '@angular/core';
import { DialogRef } from '@angular/cdk/dialog';
import { CorDialogState } from '../types/cor-dialog-state';
import { CorDialogOptions } from '../interfaces/cor-dialog-options';
import { cssClassesToArray } from '../utilities/cor-dialog-utils';

export class CorDialogRef<ComponentType = any, DialogResult = any> {
	private readonly _closing$ = new Subject<void>();
	public readonly closing$ = this._closing$.asObservable();

	private _previousTimeout: ReturnType<typeof setTimeout> | undefined;

	public readonly open = computed(() => this.state() === 'open');

	constructor(
		private readonly _cdkDialogRef: DialogRef<DialogResult, ComponentType>,
		private readonly _open: WritableSignal<boolean>,
		public readonly state: Signal<CorDialogState>,
		public readonly dialogId: number,
		private readonly _options?: CorDialogOptions
	) {	}

	public close(result?: DialogResult, delay: number = this._options?.closeDelay ?? 0) {
		// `disableClose` means the *user* cannot dismiss it by pressing Escape — that is gated
		// where the key is handled. It must not block this, or a dialog that opts out of Escape
		// also loses its own close buttons and becomes impossible to leave.
		if (!this.open) return;

		this._closing$.next();
		this._open.set(false);

		if (this._previousTimeout) clearTimeout(this._previousTimeout);

		this._previousTimeout = setTimeout(() => this._cdkDialogRef.close(result), delay);
	}

	public get componentRef() {
		return this._cdkDialogRef.componentRef;
	}

	public afterClosed() {
		return this._cdkDialogRef.closed;
	}

	public setPanelClass(panelClass: string | null | undefined): void {
		this._cdkDialogRef.config.panelClass = cssClassesToArray(panelClass);
	}

	public setOverlayClass(overlayClass: string | null | undefined): void {
		this._cdkDialogRef.config.backdropClass = cssClassesToArray(overlayClass);
	}

	public setAriaDescribedBy(ariaDescribedBy: string | null | undefined): void {
		this._cdkDialogRef.config.ariaDescribedBy = ariaDescribedBy;
	}

	public setAriaLabelledBy(ariaLabelledBy: string | null | undefined): void {
		this._cdkDialogRef.config.ariaLabelledBy = ariaLabelledBy;
	}

	public setAriaLabel(ariaLabel: string | null | undefined): void {
		this._cdkDialogRef.config.ariaLabel = ariaLabel;
	}
}
