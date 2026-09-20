import {
	booleanAttribute,
	Component,
	computed,
	effect,
	EffectRef,
	inject,
	Injector,
	input,
	linkedSignal,
	numberAttribute,
	output,
	runInInjectionContext,
	signal,
	TemplateRef,
	untracked,
	ViewContainerRef
} from '@angular/core';
import { CorDialogService } from '../services/cor-dialog.service';
import { OverlayPositionBuilder, ScrollStrategy, ScrollStrategyOptions } from '@angular/cdk/overlay';
import { injectCorDialogDefaultOptions } from '../cor-dialog-token';
import { CorDialogRef } from '../classes/cor-dialog-ref';
import { CorDialogState } from '../types/cor-dialog-state';
import { CorDialogOptions } from '../interfaces/cor-dialog-options';
import { take } from 'rxjs';

@Component({
	selector: 'cor-dialog',
	template: '<ng-content />',
	exportAs: 'corDialog',
})
export class CorDialog {
	private readonly _dialogService = inject(CorDialogService);
	private readonly _vcr = inject(ViewContainerRef);
	public readonly positionBuilder = inject(OverlayPositionBuilder);
	public readonly ssos = inject(ScrollStrategyOptions);
	private readonly _injector = inject(Injector);
	protected readonly _defaultOptions = injectCorDialogDefaultOptions();

	public readonly closed = output<any>();
	public readonly stateChanged = output<CorDialogState>();

	public readonly state = input<CorDialogState | null>(null);
	public readonly role = input<CorDialogOptions['role']>(this._defaultOptions.role);
	public readonly hasBackdrop = input(this._defaultOptions.hasBackdrop, {
		transform: booleanAttribute,
	});
	public readonly positionStrategy = input<CorDialogOptions['positionStrategy']>(this._defaultOptions.positionStrategy);
	public readonly mutablePositionStrategy = linkedSignal(() => this.positionStrategy());
	public readonly scrollStrategy = input<CorDialogOptions['scrollStrategy'] | 'close' | 'reposition' | null>(this._defaultOptions.scrollStrategy);
	public readonly restoreFocus = input<CorDialogOptions['restoreFocus']>(this._defaultOptions.restoreFocus);
	public readonly closeOnOutsidePointerEvents = input(this._defaultOptions.closeOnOutsidePointerEvents);
	public readonly mutableCloseOnOutsidePointerEvents = linkedSignal(() => this.closeOnOutsidePointerEvents());
	public readonly closeOnBackdropClick = input(this._defaultOptions.closeOnBackdropClick, {
		transform: booleanAttribute,
	});
	public readonly attachTo = input<CorDialogOptions['attachTo']>(null)
	public readonly mutableAttachTo = linkedSignal(() => this.attachTo());
	public readonly attachPositions = input<CorDialogOptions['attachPositions']>(this._defaultOptions.attachPositions);
	public readonly mutableAttachPositions = linkedSignal(() => this.attachPositions());
	public readonly autoFocus = input<CorDialogOptions['autoFocus']>(this._defaultOptions.autoFocus);
	public readonly closeDelay = input(this._defaultOptions.closeDelay, {
		transform: numberAttribute,
	});
	public readonly disableClose = input(this._defaultOptions.disableClose, {
		transform: booleanAttribute,
	});
	public readonly ariaDescribedBy = input<CorDialogOptions['ariaDescribedBy']>(null, {
		alias: 'aria-describedby',
	});
	private readonly _mutableAriaDescribedBy = linkedSignal(() => this.ariaDescribedBy());
	public readonly ariaLabelledBy = input<CorDialogOptions['ariaLabelledBy']>(null, {
		alias: 'aria-labelledby',
	});
	private readonly _mutableAriaLabelledBy = linkedSignal(() => this.ariaLabelledBy());
	public readonly ariaLabel = input<CorDialogOptions['ariaLabel']>(null, {
		alias: 'aria-label',
	});
	private readonly _mutableAriaLabel = linkedSignal(() => this.ariaLabel());
	public readonly ariaModal = input(true, {
		alias: 'aria-modal',
		transform: booleanAttribute,
	});
	private readonly _mutableAriaModal = linkedSignal(() => this.ariaModal());

	private _context = {};
	private _contentTemplate: TemplateRef<unknown> | undefined;
	private readonly _dialogRef = signal<CorDialogRef | undefined>(undefined);
	private _dialogStateEffectRef?: EffectRef;
	private readonly _backdropClass = signal<string | null | undefined>(null);
	private readonly _panelClass = signal<string | null | undefined>(null);

	public readonly stateComputed = computed(() => this._dialogRef()?.state() ?? 'closed');

	protected readonly options = computed<Partial<CorDialogOptions>>(() => {
		const scrollStrategyInput = this.scrollStrategy();
		let scrollStrategy: ScrollStrategy | null | undefined;

		if (scrollStrategyInput === 'close') {
			scrollStrategy = this.ssos.close();
		} else if (scrollStrategyInput === 'reposition') {
			scrollStrategy = this.ssos.reposition();
		} else {
			scrollStrategy = scrollStrategyInput;
		}

		return {
			role: this.role(),
			hasBackdrop: this.hasBackdrop(),
			positionStrategy: this.mutablePositionStrategy(),
			scrollStrategy,
			restoreFocus: this.restoreFocus(),
			attachTo: this.mutableAttachTo(),
			attachPositions: this.mutableAttachPositions(),
			autoFocus: this.autoFocus(),
			closeDelay: this.closeDelay(),
			closeOnOutsidePointerEvents: this.mutableCloseOnOutsidePointerEvents(),
			closeOnBackdropClick: this.closeOnBackdropClick(),
			disableClose: this.disableClose(),
			panelClass: this._panelClass() ?? '',
			backdropClass: this._backdropClass() ?? '',
			ariaDescribedBy: this._mutableAriaDescribedBy(),
			ariaLabelledBy: this._mutableAriaLabelledBy(),
			ariaLabel: this._mutableAriaLabel(),
			ariaModal: this._mutableAriaModal(),
		}
	});

	public open<DialogContext>(): void {
		if (!this._contentTemplate || this._dialogRef()) return;

		this._dialogStateEffectRef?.destroy();

		const dialogRef = this._dialogService.open<DialogContext>(
			this._contentTemplate,
			this._vcr,
			this._context as DialogContext,
			this.options()
		);

		this._dialogRef.set(dialogRef);

		runInInjectionContext(this._injector, () => {
			this._dialogStateEffectRef = effect(() => {
				const state = dialogRef.state();
				untracked(() => this.stateChanged.emit(state));
			});
		});

		dialogRef.afterClosed().pipe(take(1)).subscribe(result => {
			this._dialogRef.set(undefined);
			this.closed.emit(result);
		});
	}

	public close(result?: any, delay?: number): void {
		this._dialogRef()?.close(result, delay ?? this.options().closeDelay);
	}

	public registerTemplate(template: TemplateRef<unknown>): void {
		this._contentTemplate = template;
	}

	public setOverlayClass(overlayClass: string | null | undefined): void {
		this._backdropClass.set(overlayClass);
		this._dialogRef()?.setOverlayClass(overlayClass);
	}

	public setPanelClass(panelClass: string | null | undefined): void {
		this._panelClass.set(panelClass);
		this._dialogRef()?.setPanelClass(panelClass);
	}

	public setContext(context: unknown): void {
		this._context = { ...this._context, ...(context as Record<string, unknown>) };
	}

	public setAriaDescribedBy(ariaDescribedBy: string | null | undefined): void {
		this._mutableAriaDescribedBy.set(ariaDescribedBy);
		this._dialogRef()?.setAriaDescribedBy(ariaDescribedBy);
	}

	public setAriaLabelledBy(ariaLabelledBy: string | null | undefined): void {
		this._mutableAriaLabelledBy.set(ariaLabelledBy);
		this._dialogRef()?.setAriaLabelledBy(ariaLabelledBy);
	}

	public setAriaLabel(ariaLabel: string | null | undefined): void {
		this._mutableAriaLabel.set(ariaLabel);
		this._dialogRef()?.setAriaLabel(ariaLabel);
	}

	public setAriaModal(ariaModal: boolean): void {
		this._mutableAriaModal.set(ariaModal);
	}
}
