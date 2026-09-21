import {
	AfterViewInit, booleanAttribute, computed,
	Directive, DOCUMENT, effect,
	ElementRef,
	inject,
	InjectionToken, input, isDevMode, linkedSignal, model, NgZone, numberAttribute,
	OnDestroy,
	Provider, TemplateRef, untracked,
	ViewContainerRef
} from '@angular/core';
import {
	ConnectedPosition, ConnectionPositionPair,
	FlexibleConnectedPositionStrategy, HorizontalConnectionPos, OriginConnectionPosition,
	Overlay, OverlayConnectionPosition,
	OverlayRef,
	ScrollDispatcher,
	ScrollStrategy, VerticalConnectionPos
} from '@angular/cdk/overlay';
import { normalizePassiveListenerOptions, Platform } from '@angular/cdk/platform';
import { BrnTooltip } from './brn-tooltip';
import { BrnTooltipContent } from '../components/brn-tooltip-content';
import { Subject, take, takeUntil } from 'rxjs';
import { injectBrnTooltipDefaultOptions } from '../brn-tooltip.token';
import { AriaDescriber, FocusMonitor } from '@angular/cdk/a11y';
import { Directionality } from '@angular/cdk/bidi';
import { ComponentPortal } from '@angular/cdk/portal';
import { TooltipPosition } from '../types/tooltip-position.type';
import { TooltipTouchGestures } from '../types/tooltip-touch-gestures.type';
import { computedPrevious } from '../../../helpers/computed-previous';
import { hasModifierKey } from '@angular/cdk/keycodes';

export const SCROLL_THROTTLE_MS = 20;

export function getBrnTooltipInvalidPositionError(position: string) {
	return Error(`Tooltip position "${position}" is invalid.`);
}

export const BRN_TOOLTIP_SCROLL_STRATEGY = new InjectionToken<() => ScrollStrategy>(`brn-tooltip-scroll-strategy`);
export const BRN_TOOLTIP_SCROLL_STRATEGY_FACTORY_PROVIDER: Provider = {
	provide: BRN_TOOLTIP_SCROLL_STRATEGY,
	deps: [Overlay],
	useFactory: (overlay: Overlay): (() => ScrollStrategy) => () => overlay.scrollStrategies.reposition({
		scrollThrottle: SCROLL_THROTTLE_MS,
	}),
};

const PANEL_CLASS = 'tooltip-panel';

const passiveListenerOptions = normalizePassiveListenerOptions({
	passive: true,
});

const LONGPRESS_DELAY = 500;

const MIN_VIEWPORT_TOOLTIP_THRESHOLD = 8;
const UNBOUNDED_ANCHOR_GAP = 0;

@Directive({
	selector: '[brnTooltipTrigger]',
	exportAs: 'brnTooltipTrigger',
	providers: [BRN_TOOLTIP_SCROLL_STRATEGY_FACTORY_PROVIDER],
	host: {
		class: 'brn-tooltip-trigger',
		'[class.brn-tooltip-disabled]': 'brnTooltipDisabled()',
	}
})
export class BrnTooltipTrigger implements OnDestroy, AfterViewInit {
	private readonly _tooltipDirective = inject(BrnTooltip, { optional: true });
	private readonly _tooltipComponent = BrnTooltipContent;
	private readonly _cssClassPrefix = 'cor';
	private readonly _destroyed = new Subject<void>();
	private readonly _passiveListeners: (readonly [string, EventListenerOrEventListenerObject])[] = [];
	private readonly _defaultOptions = injectBrnTooltipDefaultOptions();

	private readonly _overlay = inject(Overlay);
	private readonly _elementRef = inject(ElementRef<HTMLElement>);
	private readonly _scrollDispatcher = inject(ScrollDispatcher);
	private readonly _viewContainerRef = inject(ViewContainerRef);
	private readonly _ngZone = inject(NgZone);
	private readonly _platform = inject(Platform);
	private readonly _ariaDescriber = inject(AriaDescriber);
	private readonly _focusMonitor = inject(FocusMonitor);
	private readonly _dir = inject(Directionality);
	private readonly _scrollStrategy = inject(BRN_TOOLTIP_SCROLL_STRATEGY);
	private readonly _document = inject(DOCUMENT);

	private _portal?: ComponentPortal<BrnTooltipContent>;
	private _viewInitialized = false;
	private _pointerExitEventsInitialized = false;
	private readonly _viewportMargin = 8;
	private _currentPosition?: TooltipPosition;
	private _touchstartTimeout?: ReturnType<typeof setTimeout>;

	private _overlayRef: OverlayRef | null = null;
	private _tooltipInstance: BrnTooltipContent | null = null;

	private _showTimeoutId?: ReturnType<typeof setTimeout>;
	private _hideTimeoutId?: ReturnType<typeof setTimeout>;

	public readonly position = input<TooltipPosition>(this._defaultOptions?.position ?? 'above');
	public readonly positionAtOrigin = input(this._defaultOptions?.positionAtOrigin ?? false, {
		transform: booleanAttribute
	});
	public readonly brnTooltipDisabled = input(false, {
		transform: booleanAttribute,
	});
	public readonly showDelay = input(this._defaultOptions?.showDelay ?? 0, {
		transform: numberAttribute,
	});
	public readonly hideDelay = input(this._defaultOptions?.hideDelay ?? 0, {
		transform: numberAttribute,
	});
	public readonly exitAnimationDuration = input(this._defaultOptions?.exitAnimationDuration ?? 0, {
		transform: numberAttribute,
	});
	public readonly tooltipContentClasses = input<string>(this._defaultOptions?.tooltipContentClasses ?? '');
	public readonly computedTooltipContentClasses = linkedSignal(() => this.tooltipContentClasses());
	public readonly touchGestures = input<TooltipTouchGestures>(this._defaultOptions?.touchGestures ?? 'auto');

	public readonly brnTooltipTrigger = model<string | TemplateRef<unknown> | null | undefined>(null);
	public readonly brnTooltipTriggerState = computed(() => this._tooltipDirective ? this._tooltipDirective.tooltipTemplate() : this.brnTooltipTrigger());

	public readonly ariaDescribedBy = input('', { alias: 'aria-describedby' });
	/**
	 * A tooltip given as plain text is its own description, so it is used as one unless the
	 * caller says otherwise. Making every call site repeat the same string in aria-describedby
	 * is boilerplate that gets forgotten, and a forgotten one leaves the tooltip invisible to a
	 * screen reader while looking perfectly fine on screen.
	 */
	public readonly computedAriaDescribedBy = linkedSignal(() => {
		const explicit = this.ariaDescribedBy();
		if (explicit) return explicit;

		const content = this.brnTooltipTrigger();
		return typeof content === 'string' ? content : '';
	});
	public readonly ariaDescribedByPrevious = computedPrevious(this.computedAriaDescribedBy);

	constructor() {
		this._dir.change.pipe(takeUntil(this._destroyed)).subscribe(() => {
			if (this._overlayRef) this.updatePosition(this._overlayRef);
		});

		this._viewportMargin = MIN_VIEWPORT_TOOLTIP_THRESHOLD;

		this.initBrnTooltipTriggerEffect();
		this.initAriaDescribedByPreviousEffect();
		this.initTooltipContentClassesEffect();
		this.initPositionEffect();
		this.initPositionAtOriginEffect();
		this.initBrnTooltipDisabledEffect();
		this.initExitAnimationDurationEffect();
		this.initHideDelayEffect();
	}

	public setTooltipContentClasses(tooltipContentClasses: string): void {
		this.computedTooltipContentClasses.set(tooltipContentClasses);
	}

	public setAriaDescribedBy(ariaDescribedBy: string): void {
		this.computedAriaDescribedBy.set(ariaDescribedBy);
	}

	private initPositionEffect(): void {
		effect(() => {
			this.position();
			if (this._overlayRef) {
				this.updatePosition(this._overlayRef);
				this._overlayRef.updatePosition();
			}
		});
	}

	private initBrnTooltipDisabledEffect(): void {
		effect(() => {
			if (this.brnTooltipDisabled()) {
				this.hide(0);
			} else {
				this.setupPointerEnterEventsIfNeeded();
			}
		});
	}

	private initPositionAtOriginEffect(): void {
		effect(() => {
			this.positionAtOrigin();
			this.detach();
			this._overlayRef = null;
		});
	}

	private initTooltipContentClassesEffect(): void {
		effect(() => {
			if (this._tooltipInstance) {
				this._tooltipInstance.tooltipClasses.set(this.computedTooltipContentClasses() ?? '');
			}
		});
	}

	private initAriaDescribedByPreviousEffect(): void {
		effect(() => {
			const ariaDescribedBy = this.computedAriaDescribedBy();
			this._ariaDescriber.removeDescription(
				this._elementRef.nativeElement,
				untracked(() => this.ariaDescribedByPrevious()),
				'tooltip',
			);

			// A disabled tooltip is not shown, so describing the trigger with words nobody can
			// see announces something that is not there.
			if (ariaDescribedBy && !this.brnTooltipDisabled() && !this.isTooltipVisible()) {
				// aria-describedby here is a message, not an id list, and Angular leaves the
				// static attribute on the element as well as handing it over as an input. Left
				// alone it reads as a reference to an id that does not exist, which is worse
				// than no description at all; the describer adds a real one below.
				const element = this._elementRef.nativeElement;
				if (element.getAttribute('aria-describedby') === ariaDescribedBy) {
					element.removeAttribute('aria-describedby');
				}

				this._ngZone.runOutsideAngular(() => {
					Promise.resolve().then(() => this._ariaDescriber.describe(this._elementRef.nativeElement, ariaDescribedBy, 'tooltip'));
				});
			}
		});
	}

	private initBrnTooltipTriggerEffect(): void {
		effect(() => {
			const brnTooltipTriggerState = this.brnTooltipTriggerState();
			const isTooltipVisible = this.isTooltipVisible();
			untracked(() => {
				if (!brnTooltipTriggerState && isTooltipVisible) {
					this.hide(0);
				} else {
					this.setupPointerEnterEventsIfNeeded();
					this.updateTooltipContent();
				}
			});
		});
	}

	private initExitAnimationDurationEffect(): void {
		effect(() => {
			if (this._tooltipInstance) {
				this._tooltipInstance.exitAnimationDuration = this.exitAnimationDuration();
			}
		});
	}

	private initHideDelayEffect(): void {
		effect(() => {
			if (this._tooltipInstance) {
				this._tooltipInstance.mouseLeaveHideDelay = this.hideDelay();
			}
		});
	}

	public ngAfterViewInit(): void {
		this._viewInitialized = true;
		this.setupPointerEnterEventsIfNeeded();

		this._focusMonitor.monitor(this._elementRef).pipe(takeUntil(this._destroyed)).subscribe((origin) => {
			if (!origin) {
				this._ngZone.run(() => this.hide(0));
			} else {
				this._ngZone.run(() => this.show());
			}
		});

		if (ngDevMode && !this.computedAriaDescribedBy()) {
			// Only reachable for a tooltip whose content is a template: there is no text to take
			// a description from, so the caller has to supply one.
			console.warn('BrnTooltip: a templated tooltip needs an "aria-describedby" for accessibility.');
		}
	}

	public ngOnDestroy(): void {
		const nativeElement = this._elementRef.nativeElement;

		clearTimeout(this._touchstartTimeout);
		clearTimeout(this._showTimeoutId);
		clearTimeout(this._hideTimeoutId);

		if (this._overlayRef) {
			this._overlayRef.dispose();
			this._tooltipInstance = null;
		}

		this._passiveListeners.forEach(([event, listener]) => nativeElement.removeEventListener(event, listener, passiveListenerOptions));
		this._passiveListeners.length = 0;

		this._destroyed.next();
		this._destroyed.complete();

		this._ariaDescriber.removeDescription(nativeElement, this.computedAriaDescribedBy(), 'tooltip');
		this._focusMonitor.stopMonitoring(nativeElement);
	}

	public show(delay: number = this.showDelay(), origin?: { x: number, y: number }): void {
		if (this.brnTooltipDisabled() || this.isTooltipVisible()) {
			this._tooltipInstance?.cancelPendingAnimations();
			return;
		}

		if (delay > 0) {
			this._showTimeoutId = setTimeout(() => this.showTooltip(origin), delay);
		} else {
			this.showTooltip(origin);
		}
	}

	private showTooltip(origin?: { x: number, y: number }): void {
		const overlayRef = this.createOverlay(origin);
		this.detach();
		this._portal = this._portal || new ComponentPortal(this._tooltipComponent, this._viewContainerRef);
		const instance = (this._tooltipInstance = overlayRef.attach(this._portal).instance);
		instance.triggerElement = this._elementRef.nativeElement;
		instance.mouseLeaveHideDelay = this.hideDelay();
		instance.tooltipClasses.set(this.computedTooltipContentClasses());
		instance.exitAnimationDuration = this.exitAnimationDuration();
		instance.side.set(this._currentPosition ?? 'above');
		instance.afterHidden.pipe(takeUntil(this._destroyed)).subscribe(() => this.detach());
		this.updateTooltipContent();
		instance.show(0);
	}

	private hide(delay: number = this.hideDelay(), exitAnimationDuration: number = this.exitAnimationDuration()): void {
		clearTimeout(this._showTimeoutId);

		const instance = this._tooltipInstance;
		if (instance) {
			if (instance.isVisible()) {
				instance.hide(delay, exitAnimationDuration);
			} else {
				instance.cancelPendingAnimations();
				this.detach();
			}
		}
	}

	public toggle(origin?: { x: number, y: number }): void {
		this.isTooltipVisible() ? this.hide() : this.show(undefined, origin);
	}

	private isTooltipVisible(): boolean {
		return !!this._tooltipInstance && this._tooltipInstance.isVisible();
	}

	private createOverlay(origin?: { x: number, y: number }): OverlayRef {
		if (this._overlayRef) {
			const existingStrategy = this._overlayRef.getConfig().positionStrategy as FlexibleConnectedPositionStrategy;

			if ((!this.positionAtOrigin() || !origin) && existingStrategy._origin instanceof ElementRef) return this._overlayRef;

			this.detach();
		}

		const scrollableAncestors = this._scrollDispatcher.getAncestorScrollContainers(this._elementRef);

		const strategy = this._overlay
			.position()
			.flexibleConnectedTo(this.positionAtOrigin() ? origin || this._elementRef : this._elementRef)
			.withTransformOriginOn(`.${this._cssClassPrefix}-tooltip`)
			.withFlexibleDimensions(false)
			.withViewportMargin(this._viewportMargin)
			.withScrollableContainers(scrollableAncestors);

		strategy.positionChanges.pipe(takeUntil(this._destroyed)).subscribe(change => {
			this.updateCurrentPositionClass(change.connectionPair);

			if (this._tooltipInstance) {
				if (change.scrollableViewProperties.isOverlayClipped && this._tooltipInstance.isVisible()) {
					this._ngZone.run(() => this.hide(0));
				}
			}
		});

		this._overlayRef = this._overlay.create({
			direction: this._dir,
			positionStrategy: strategy,
			panelClass: `${this._cssClassPrefix}-${PANEL_CLASS}`,
			scrollStrategy: this._scrollStrategy(),
		});

		this.updatePosition(this._overlayRef);

		this._overlayRef
			.detachments()
			.pipe(takeUntil(this._destroyed))
			.subscribe(() => this.detach());

		this._overlayRef
			.outsidePointerEvents()
			.pipe(takeUntil(this._destroyed))
			.subscribe(() => this._tooltipInstance?.handleBodyInteraction());

		this._overlayRef
			.keydownEvents()
			.pipe(takeUntil(this._destroyed))
			.subscribe(event => {
				if (this.isTooltipVisible() && event.key === 'Escape' && !hasModifierKey(event)) {
					event.preventDefault();
					event.stopPropagation();
					this._ngZone.run(() => this.hide(0));
				}
			});

		if (this._defaultOptions?.disableTooltipInteractivity) {
			this._overlayRef.addPanelClass(`${this._cssClassPrefix}-tooltip-panel-non-interactive`);
		}

		return this._overlayRef;
	}

	private detach(): void {
		if (this._overlayRef?.hasAttached()) this._overlayRef?.detach();
		this._tooltipInstance = null;
	}

	private updatePosition(overlayRef: OverlayRef): void {
		const position = overlayRef.getConfig().positionStrategy as FlexibleConnectedPositionStrategy;
		const origin = this.getOrigin();
		const overlay = this.getOverlayPosition();

		position.withPositions([
			this.addOffset({ ...origin.main, ...overlay.main }),
			this.addOffset({ ...origin.fallback, ...overlay.fallback }),
		]);
	}

	private addOffset(position: ConnectedPosition): ConnectedPosition {
		const offset = UNBOUNDED_ANCHOR_GAP;
		const isLtr = !this._dir || this._dir.value === 'ltr';

		if (position.originY === 'top') {
			position.offsetY = -offset;
		} else if (position.originY === 'bottom') {
			position.offsetY = offset;
		} else if (position.originX === 'start') {
			position.offsetX = isLtr ? -offset : offset;
		} else if (position.originX === 'end') {
			position.offsetX = isLtr ? offset : -offset;
		}

		return position;
	}

	private getOrigin(): { main: OriginConnectionPosition, fallback: OriginConnectionPosition } {
		const isLtr = !this._dir || this._dir.value === 'ltr';
		const position = this.position();
		let originPosition: OriginConnectionPosition;

		if (position === 'above' || position === 'below') {
			originPosition = {
				originX: 'center',
				originY: position === 'above' ? 'top' : 'bottom',
			};
		} else if (position === 'before' || (position === 'left' && isLtr) || (position === 'right' && !isLtr)) {
			originPosition = { originX: 'start', originY: 'center' };
		} else if (position === 'after' || (position === 'right' && isLtr) || (position === 'left' && !isLtr)) {
			originPosition = { originX: 'end', originY: 'center' };
		} else if (typeof isDevMode() === 'undefined' || isDevMode()) {
			throw getBrnTooltipInvalidPositionError(position);
		}

		const { x, y } = this.invertPosition(originPosition!.originX, originPosition!.originY);

		return {
			main: originPosition!,
			fallback: { originX: x, originY: y },
		};
	}

	private getOverlayPosition(): { main: OverlayConnectionPosition; fallback: OverlayConnectionPosition } {
		const isLtr = !this._dir || this._dir.value === 'ltr';
		const position = this.position();
		let overlayPosition: OverlayConnectionPosition;

		if (position === 'above') {
			overlayPosition = { overlayX: 'center', overlayY: 'bottom' };
		} else if (position === 'below') {
			overlayPosition = { overlayX: 'center', overlayY: 'top' };
		} else if (position === 'before' || (position === 'left' && isLtr) || (position === 'right' && !isLtr)) {
			overlayPosition = { overlayX: 'end', overlayY: 'center' };
		} else if (position === 'after' || (position === 'right' && isLtr) || (position === 'left' && !isLtr)) {
			overlayPosition = { overlayX: 'start', overlayY: 'center' };
		} else if (typeof isDevMode() === 'undefined' || isDevMode()) {
			throw getBrnTooltipInvalidPositionError(position);
		}

		const { x, y } = this.invertPosition(overlayPosition!.overlayX, overlayPosition!.overlayY);

		return {
			main: overlayPosition!,
			fallback: { overlayX: x, overlayY: y }
		};
	}

	private updateTooltipContent(): void {
		if (this._tooltipInstance) {
			this._tooltipInstance.content.set(this.brnTooltipTriggerState() ?? null);

			this._ngZone.onMicrotaskEmpty.pipe(take(1), takeUntil(this._destroyed)).subscribe(() => {
				if (this._tooltipInstance) this._overlayRef?.updatePosition();
			});
		}
	}

	private invertPosition(x: HorizontalConnectionPos, y: VerticalConnectionPos) {
		if (this.position() === 'above' || this.position() === 'below') {
			if (y === 'top') {
				y = 'bottom';
			} else if (y === 'bottom') {
				y = 'top';
			}
		} else {
			if (x === 'end') {
				x = 'start';
			} else if (x === 'start') {
				x = 'end';
			}
		}

		return { x, y };
	}

	private updateCurrentPositionClass(connectionPair: ConnectionPositionPair): void {
		const { overlayY, originX, originY } = connectionPair;
		let newPosition: TooltipPosition;

		if (overlayY === 'center') {
			if (this._dir && this._dir.value === 'rtl') {
				newPosition = originX === 'end' ? 'left' : 'right';
			} else {
				newPosition = originX === 'start' ? 'left' : 'right';
			}
		} else {
			newPosition = overlayY === 'bottom' && originY === 'top' ? 'above' : 'below';
		}

		if (newPosition !== this._currentPosition) {
			this._tooltipInstance?.side.set(newPosition);
			this._currentPosition = newPosition;
		}
	}

	private setupPointerEnterEventsIfNeeded(): void {
		if (this.brnTooltipDisabled() || !this.brnTooltipTriggerState() || !this._viewInitialized || this._passiveListeners.length) {
			return;
		}

		if (this.platformSupportsMouseEvents()) {
			this._passiveListeners.push([
				'mouseenter',
				event => {
					this.setupPointerExitEventsIfNeeded();
					let point = undefined;
					if ((event as MouseEvent).x !== undefined && (event as MouseEvent).y !== undefined) {
						point = event as MouseEvent;
					}
					this.show(undefined, point);
				}
			]);
		} else if (this.touchGestures() !== 'off') {
			this.disableNativeGesturesIfNecessary();

			this._passiveListeners.push([
				'touchstart',
				event => {
					const touch = (event as TouchEvent).targetTouches?.[0];
					const origin = touch ? { x: touch.clientX, y: touch.clientY } : undefined;
					this.setupPointerExitEventsIfNeeded();
					clearTimeout(this._touchstartTimeout);
					this._touchstartTimeout = setTimeout(() => this.show(undefined, origin), LONGPRESS_DELAY);
				}
			]);
		}

		this.addListeners(this._passiveListeners);
	}

	private setupPointerExitEventsIfNeeded(): void {
		if (this._pointerExitEventsInitialized) return;
		this._pointerExitEventsInitialized = true;

		const exitListeners: (readonly [string, EventListenerOrEventListenerObject])[] = [];
		if (this.platformSupportsMouseEvents()) {
			exitListeners.push(
				[
					'mouseleave',
					event => {
						const newTarget = (event as MouseEvent).relatedTarget as Node | null;
						if (newTarget || !this._overlayRef?.overlayElement.contains(newTarget)) this.hide();
					}
				],
				[
					'wheel',
					event => this.wheelListener(event as WheelEvent)
				]
			)
		} else if (this.touchGestures() !== 'off') {
			this.disableNativeGesturesIfNecessary();
			const touchendListener = () => {
				clearTimeout(this._touchstartTimeout);
				this.hide(this._defaultOptions?.touchendHideDelay);
			};

			exitListeners.push(['touchend', touchendListener], ['touchcancel', touchendListener]);
		}

		this.addListeners(exitListeners);
		this._passiveListeners.push(...exitListeners);
	}

	private addListeners(listeners: (readonly [string, EventListenerOrEventListenerObject])[]): void {
		listeners.forEach(([event, listener]) => {
			this._elementRef.nativeElement.addEventListener(event, listener, passiveListenerOptions);
		});
	}

	private platformSupportsMouseEvents(): boolean {
		return !this._platform.IOS && !this._platform.ANDROID;
	}

	private wheelListener(event: WheelEvent): void {
		if (this.isTooltipVisible()) {
			const elementUnderPointer = this._document.elementFromPoint(event.clientX, event.clientY);
			const element = this._elementRef.nativeElement;

			if (elementUnderPointer !== element && !element.contains(elementUnderPointer)) this.hide();
		}
	}

	private disableNativeGesturesIfNecessary(): void {
		const gestures = this.touchGestures();

		if (gestures !== 'off') {
			const element = this._elementRef.nativeElement;
			const style = element.style;

			if (gestures === 'on' || (element.nodeName !== 'INPUT' && element.nodeName !== 'TEXTAREA')) {
				style.userSelect =
					(style as Record<string, unknown>)['msUserSelect'] = style.webkitUserSelect = (style as Record<string, unknown>)['MozUserSelect'] = 'none';
			}

			if (gestures === 'on' || !element.draggable) {
				(style as any).webkitUserDrag = 'none';
			}

			style.touchAction = 'none';
			(style as any).webkitTapHighlightColor = 'transparent';
		}
	}
}
