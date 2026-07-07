import { Directionality } from '@angular/cdk/bidi';
import type { BooleanInput } from '@angular/cdk/coercion';
import { OverlayPositionBuilder, type ScrollStrategy, ScrollStrategyOptions } from '@angular/cdk/overlay';
import {
	afterNextRender,
	booleanAttribute,
	computed,
	DestroyRef,
	Directive,
	effect,
	inject,
	Injector,
	input,
	output,
	type Signal,
	signal,
	type TemplateRef,
	untracked,
	ViewContainerRef,
} from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import type { OreDialogOptions } from './ore-dialog-options';
import type { OreDialogRef } from './ore-dialog-ref';
import type { OreDialogState } from './ore-dialog-state';
import { injectOreDialogDefaultOptions } from './ore-dialog-token';
import { cssClassesToArray } from './ore-dialog-utils';
import { OreDialogService } from './ore-dialog.service';

let dialogIdSequence = 0;

type DialogContentRegistration<TContext> = {
	template: TemplateRef<unknown>;
	context: Signal<TContext | undefined>;
	panelClass: Signal<string | null | undefined>;
};

@Directive({
	selector: '[oreDialog],ore-dialog',
	exportAs: 'oreDialog',
})
export class OreDialog<TResult = unknown, TContext extends Record<string, unknown> = Record<string, unknown>> {
	private readonly _dialogService = inject(OreDialogService);
	private readonly _destroyRef = inject(DestroyRef);
	private readonly _vcr = inject(ViewContainerRef);
	protected readonly _positionBuilder = inject(OverlayPositionBuilder);
	private readonly _scrollStrategies = inject(ScrollStrategyOptions);
	private readonly _injector = inject(Injector);
	private readonly _directionality = inject(Directionality);
	protected readonly _defaultOptions = injectOreDialogDefaultOptions();

	private readonly _dialogRef = signal<OreDialogRef<TResult> | undefined>(undefined);
	private readonly _origin = signal<OreDialogOptions['attachTo']>(undefined);
	private readonly _panelClass = signal<string | string[] | null | undefined>(undefined);
	private readonly _backdropClass = signal<string | string[] | null | undefined>(undefined);
	private _content: DialogContentRegistration<TContext> | undefined;
	private _destroyed = false;
	private _overlayClass: Signal<string | null | undefined> | undefined;
	private readonly _resolvedBackdropClass = computed(
		() => this._backdropClass() ?? this._overlayClass?.() ?? this._defaultOptions.backdropClass,
	);
	private readonly _resolvedPanelClass = computed(
		() => this._panelClass() ?? this._content?.panelClass() ?? this._defaultOptions.panelClass,
	);

	public readonly closed = output<TResult>();
	public readonly stateChanged = output<OreDialogState>();
	public readonly stateComputed = computed<OreDialogState>(() => this._dialogRef()?.state() ?? 'closed');

	public readonly id = input<string>(`ore-dialog-${++dialogIdSequence}`);
	public readonly state = input<OreDialogState | null>(null);
	public readonly role = input<OreDialogOptions['role']>(this._defaultOptions.role);
	public readonly hasBackdrop = input<boolean, BooleanInput>(this._defaultOptions.hasBackdrop, {
		transform: booleanAttribute,
	});
	public readonly positionStrategy = input<OreDialogOptions['positionStrategy']>(this._defaultOptions.positionStrategy);
	public readonly scrollStrategy = input<OreDialogOptions['scrollStrategy'] | 'close' | 'reposition' | null>(
		this._defaultOptions.scrollStrategy,
	);
	public readonly restoreFocus = input<OreDialogOptions['restoreFocus']>(this._defaultOptions.restoreFocus);
	public readonly closeOnOutsidePointerEvents = input<boolean, BooleanInput>(
		this._defaultOptions.closeOnOutsidePointerEvents,
		{ transform: booleanAttribute },
	);

	public readonly attachTo = input<OreDialogOptions['attachTo']>(this._defaultOptions.attachTo);
	public readonly attachPositions = input<OreDialogOptions['attachPositions']>(this._defaultOptions.attachPositions);
	public readonly autoFocus = input<OreDialogOptions['autoFocus']>(this._defaultOptions.autoFocus);
	public readonly disableClose = input<boolean, BooleanInput>(this._defaultOptions.disableClose, {
		transform: booleanAttribute,
	});
	public readonly ariaDescribedBy = input<OreDialogOptions['ariaDescribedBy']>(this._defaultOptions.ariaDescribedBy, {
		alias: 'aria-describedby',
	});
	public readonly ariaLabelledBy = input<OreDialogOptions['ariaLabelledBy']>(this._defaultOptions.ariaLabelledBy, {
		alias: 'aria-labelledby',
	});
	public readonly ariaLabel = input<OreDialogOptions['ariaLabel']>(this._defaultOptions.ariaLabel, {
		alias: 'aria-label',
	});
	public readonly ariaModal = input<boolean, BooleanInput>(this._defaultOptions.ariaModal, {
		alias: 'aria-modal',
		transform: booleanAttribute,
	});

	protected readonly _options = computed<Partial<OreDialogOptions>>(() => ({
		id: this.id(),
		role: this.role(),
		direction: this._directionality.valueSignal(),
		hasBackdrop: this.hasBackdrop(),
		positionStrategy: this.getPositionStrategy(),
		scrollStrategy: this.getScrollStrategy(),
		restoreFocus: this.restoreFocus(),
		closeOnOutsidePointerEvents: this.closeOnOutsidePointerEvents(),
		attachTo: this.getAttachTo(),
		attachPositions: this.attachPositions(),
		autoFocus: this.autoFocus(),
		disableClose: this.disableClose(),
		backdropClass: cssClassesToArray(this._resolvedBackdropClass()),
		panelClass: cssClassesToArray(this._resolvedPanelClass()),
		ariaDescribedBy: this.ariaDescribedBy(),
		ariaLabelledBy: this.ariaLabelledBy(),
		ariaLabel: this.ariaLabel(),
		ariaModal: this.ariaModal(),
	}));

	constructor() {
		// Registered first so the flag is set before forceClose() below tears the dialog down and
		// emits on closed$/stateChanged$ - otherwise those emits hit a destroyed OutputRef (NG0953).
		this._destroyRef.onDestroy(() => (this._destroyed = true));
		this._destroyRef.onDestroy(() => this._dialogRef()?.forceClose());
		this._syncPanelClass();
		this._syncOverlayClass();

		afterNextRender(() => {
			effect(
				() => {
					const state = this.state();
					if (state === 'open') untracked(() => this.open());
					if (state === 'closed') untracked(() => this.close());
				},
				{ injector: this._injector },
			);
		});
	}

	public open(): void {
		if (!this._content) return;

		const currentRef = this._dialogRef();
		if (currentRef) {
			currentRef.reopen();
			return;
		}

		const dialogRef = this._dialogService.open<TContext, TResult>(
			this._content.template,
			this._vcr,
			this._content.context() ?? ({} as TContext),
			this._options(),
		);
		this._dialogRef.set(dialogRef);

		dialogRef.stateChanged$.pipe(takeUntilDestroyed(this._destroyRef)).subscribe((state) => {
			if (!this._destroyed) this.stateChanged.emit(state);
		});

		dialogRef.closed$.pipe(takeUntilDestroyed(this._destroyRef)).subscribe((result) => {
			if (this._dialogRef() === dialogRef) this._dialogRef.set(undefined);
			if (!this._destroyed) this.closed.emit(result as TResult);
		});
	}

	public close(result?: TResult): void {
		this._dialogRef()?.close(result);
	}

	public registerContent(
		template: TemplateRef<unknown>,
		context: Signal<TContext | undefined>,
		panelClass: Signal<string | null | undefined>,
	): void {
		this._content = { template, context, panelClass };
	}

	public registerOverlayClass(overlayClass: Signal<string | null | undefined>): void {
		this._overlayClass = overlayClass;
	}

	public setOrigin(origin: OreDialogOptions['attachTo']): void {
		this._origin.set(origin);
	}

	public setOverlayClass(overlayClass: string | string[] | null | undefined): void {
		this._backdropClass.set(overlayClass);
		this._dialogRef()?.setOverlayClass(overlayClass);
	}

	public setPanelClass(panelClass: string | string[] | null | undefined): void {
		this._panelClass.set(panelClass);
		this._dialogRef()?.setPanelClass(panelClass);
	}

	public updatePosition(): void {
		this._dialogRef()?.updatePosition();
	}

	protected getAttachTo(): OreDialogOptions['attachTo'] {
		return this._origin() ?? this.attachTo();
	}

	protected getPositionStrategy(): OreDialogOptions['positionStrategy'] {
		return this.positionStrategy();
	}

	private getScrollStrategy(): ScrollStrategy | null | undefined {
		const strategy = this.scrollStrategy();
		if (strategy === 'close') return this._scrollStrategies.close();
		if (strategy === 'reposition') return this._scrollStrategies.reposition();
		return strategy;
	}

	private _syncPanelClass(): void {
		effect(
			() => {
				const dialogRef = this._dialogRef();
				if (!dialogRef) return;

				const panelClass = this._resolvedPanelClass();
				untracked(() => dialogRef.setPanelClass(panelClass));
			},
			{ injector: this._injector },
		);
	}

	private _syncOverlayClass(): void {
		effect(
			() => {
				const dialogRef = this._dialogRef();
				if (!dialogRef) return;

				const overlayClass = this._resolvedBackdropClass();
				untracked(() => dialogRef.setOverlayClass(overlayClass));
			},
			{ injector: this._injector },
		);
	}
}
