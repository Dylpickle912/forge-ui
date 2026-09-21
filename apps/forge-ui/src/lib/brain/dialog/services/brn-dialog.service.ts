import { Dialog, DIALOG_DATA } from '@angular/cdk/dialog';
import {
	computed,
	effect,
	EffectRef,
	inject,
	Injectable,
	Injector,
	RendererFactory2,
	runInInjectionContext,
	signal,
	StaticProvider,
	TemplateRef,
	untracked,
	ViewContainerRef
} from '@angular/core';
import {
	ComponentType,
	OverlayOutsideClickDispatcher,
	OverlayPositionBuilder,
	ScrollStrategyOptions
} from '@angular/cdk/overlay';
import { BrnDialogOptions } from '../interfaces/brn-dialog-options';
import { BrnDialogRef } from '../classes/brn-dialog-ref';
import { filter, Subject, takeUntil } from 'rxjs';
import { BrnDialogState } from '../types/brn-dialog-state';
import { cssClassesToArray } from '../utilities/brn-dialog-utils';

let dialogSequence = 0;

export type BrnDialogContext<T> = T & { close: (result?: any) => void };

export const BRN_DIALOG_DATA = DIALOG_DATA;

@Injectable({
	providedIn: 'root'
})
export class BrnDialogService {
	private readonly _overlayCloseDispatcher = inject(OverlayOutsideClickDispatcher);
	private readonly _cdkDialog = inject(Dialog);
	private readonly _rendererFactory = inject(RendererFactory2);
	private readonly _renderer = this._rendererFactory.createRenderer(null, null);
	private readonly _positionBuilder = inject(OverlayPositionBuilder);
	private readonly _sso = inject(ScrollStrategyOptions);
	private readonly _injector = inject(Injector);

	public open<DialogContext>(content: ComponentType<unknown> | TemplateRef<unknown>, vcr?: ViewContainerRef, context?: DialogContext, options?: Partial<BrnDialogOptions>) {
		if (options?.id && this._cdkDialog.getDialogById(options.id)) throw new Error(`Dialog with ID: ${options.id} already exists`);

		const positionStrategy = options?.positionStrategy ?? (options?.attachTo && options?.attachPositions && options?.attachPositions?.length > 0 ? this._positionBuilder?.flexibleConnectedTo(options.attachTo).withPositions(options.attachPositions ?? []).withViewportMargin(8).withPush(true) : this._positionBuilder.global().centerHorizontally().centerVertically());

		let brnDialogRef!: BrnDialogRef;
		let effectRef!: EffectRef;

		const contextOrData: BrnDialogContext<any> = {
			...context,
			close: (result: any = undefined) => brnDialogRef.close(result, options?.closeDelay),
		};

		const destroyed$ = new Subject<void>();
		const open = signal<boolean>(true);
		const state = computed<BrnDialogState>(() => (open() ? 'open' : 'closed'));
		const dialogId = ++dialogSequence;

		// eslint-disable-next-line @typescript-eslint/ban-ts-comment
		// @ts-ignore
		const cdkDialogRef = this._cdkDialog.open(content, {
			id: options?.id ?? `brn-dialog-${dialogId}`,
			role: options?.role,
			viewContainerRef: vcr,
			templateContext: () => ({
				$implicit: contextOrData,
			}),
			data: contextOrData,
			hasBackdrop: options?.hasBackdrop,
			panelClass: cssClassesToArray(options?.panelClass),
			backdropClass: cssClassesToArray(options?.backdropClass, 'bg-transparent'),
			positionStrategy,
			scrollStrategy: options?.scrollStrategy,
			restoreFocus: options?.restoreFocus,
			// Always true, so the CDK never closes the dialog on its own. Dismissal is wired up
			// below from our own options: the backdrop from closeOnBackdropClick, Escape from
			// disableClose. With this left false the CDK closed on both regardless of what the
			// caller asked for, which made closeOnBackdropClick: false and disableClose: true
			// silently do nothing — an alert dialog could still be dismissed by clicking away.
			disableClose: true,
			autoFocus: options?.autoFocus ?? 'first-tabbable',
			ariaDescribedBy: options?.ariaDescribedBy ?? `brn-dialog-description-${dialogId}`,
			ariaLabelledBy: options?.ariaLabelledBy ?? `brn-dialog-title-${dialogId}`,
			ariaLabel: options?.ariaLabel,
			ariaModal: options?.ariaModal,
			injector: options?.injector,
			providers: cdkDialogRef => {
				brnDialogRef = new BrnDialogRef(cdkDialogRef, open, state, dialogId, options as BrnDialogOptions);

				runInInjectionContext(this._injector, () => {
					untracked(() => {
						effectRef = effect(() => {
							if (overlay) this._renderer.setAttribute(overlay, 'data-state', state());
							if (backdrop) this._renderer.setAttribute(backdrop, 'data-state', state());
						});
					})
				});

				const providers: StaticProvider[] = [
					{
						provide: BrnDialogRef,
						useValue: brnDialogRef
					}
				];

				if (options?.providers) {
					if (typeof options.providers === 'function') providers.push(...options.providers());
					if (Array.isArray(options.providers)) providers.push(...options.providers);
				}

				return providers;
			}
		});

		const overlay = cdkDialogRef.overlayRef.overlayElement;
		const backdrop = cdkDialogRef.overlayRef.backdropElement;

		if (options?.closeOnOutsidePointerEvents) {
			cdkDialogRef.outsidePointerEvents.pipe(takeUntil(destroyed$)).subscribe(() => {
				if (this._overlayCloseDispatcher._attachedOverlays.at(-1) === cdkDialogRef.overlayRef) {
					brnDialogRef.close(undefined, options?.closeDelay);
				}
			});
		}

		if (options?.closeOnBackdropClick) {
			cdkDialogRef.backdropClick.pipe(takeUntil(destroyed$)).subscribe(() => {
				brnDialogRef.close(undefined, options?.closeDelay);
			});
		}

		if (!options?.disableClose) {
			cdkDialogRef.keydownEvents.pipe(
				filter(e => e.key === 'Escape'),
				takeUntil(destroyed$),
			).subscribe(() => brnDialogRef.close(undefined, options?.closeDelay));
		}

		cdkDialogRef.closed.pipe(takeUntil(destroyed$)).subscribe(() => {
			effectRef?.destroy();
			destroyed$.next();
		});

		return brnDialogRef;
	}
}
