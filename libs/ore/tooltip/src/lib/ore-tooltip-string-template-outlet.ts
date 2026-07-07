import {
	Directive,
	effect,
	type EffectRef,
	type EmbeddedViewRef,
	inject,
	input,
	type OnDestroy,
	TemplateRef,
	ViewContainerRef,
} from '@angular/core';

export function isTemplateRef<C = unknown>(value: unknown): value is TemplateRef<C> {
	return value instanceof TemplateRef;
}

export interface OreTemplateOutletContext {
	$implicit: unknown;
	[key: string]: unknown;
}

@Directive({
	selector: '[oreTooltipStringTemplateOutlet]',
	exportAs: 'oreTooltipStringTemplateOutlet',
})
export class OreTooltipStringTemplateOutlet<T = unknown> implements OnDestroy {
	private readonly _viewContainer = inject(ViewContainerRef);
	private readonly _templateRef = inject(TemplateRef<void>);

	private _embeddedViewRef: EmbeddedViewRef<OreTemplateOutletContext> | null = null;
	private readonly _context = {} as OreTemplateOutletContext;

	private _isFirstChange = true;
	private _lastOutletWasTemplate = false;
	private _lastTemplateRef: TemplateRef<void> | null = null;
	private _lastContext?: OreTemplateOutletContext;

	public readonly oreTooltipStringTemplateOutletContext = input<OreTemplateOutletContext | undefined>(undefined);
	public readonly oreTooltipStringTemplateOutlet = input.required<T | TemplateRef<void>>();

	_hasContextShapeChanged(context: OreTemplateOutletContext | undefined): boolean {
		if (!context) {
			return false;
		}
		const prevCtxKeys = Object.keys(this._lastContext || {});
		const currCtxKeys = Object.keys(context || {});

		if (prevCtxKeys.length === currCtxKeys.length) {
			for (const propName of currCtxKeys) {
				if (!prevCtxKeys.includes(propName)) {
					return true;
				}
			}
			return false;
		} else {
			return true;
		}
	}

	_shouldViewBeRecreated(
		stringTemplateOutlet: TemplateRef<void> | T,
		stringTemplateOutletContext: OreTemplateOutletContext | undefined,
	): boolean {
		const isTemplate = isTemplateRef(stringTemplateOutlet);

		const shouldOutletRecreate =
			this._isFirstChange ||
			isTemplate !== this._lastOutletWasTemplate ||
			(isTemplate && stringTemplateOutlet !== this._lastTemplateRef);

		const shouldContextRecreate = this._hasContextShapeChanged(stringTemplateOutletContext);
		return shouldContextRecreate || shouldOutletRecreate;
	}

	_updateTrackingState(
		stringTemplateOutlet: TemplateRef<void> | T,
		stringTemplateOutletContext: OreTemplateOutletContext | undefined,
	): void {
		const isTemplate = isTemplateRef(stringTemplateOutlet);
		if (this._isFirstChange && !isTemplate) {
			this._isFirstChange = false;
		}

		if (stringTemplateOutletContext !== undefined) {
			this._lastContext = stringTemplateOutletContext;
		}

		this._lastOutletWasTemplate = isTemplate;
		this._lastTemplateRef = isTemplate ? stringTemplateOutlet : null;
	}

	private readonly _viewEffect: EffectRef = effect(() => {
		const stringTemplateOutlet = this.oreTooltipStringTemplateOutlet();
		const stringTemplateOutletContext = this.oreTooltipStringTemplateOutletContext();

		if (!this._isFirstChange && isTemplateRef(stringTemplateOutlet)) {
			this._isFirstChange = true;
		}

		if (!isTemplateRef(stringTemplateOutlet)) {
			this._context['$implicit'] = stringTemplateOutlet as T;
		}

		const recreateView = this._shouldViewBeRecreated(stringTemplateOutlet, stringTemplateOutletContext);
		this._updateTrackingState(stringTemplateOutlet, stringTemplateOutletContext);

		if (recreateView) {
			this._recreateView(stringTemplateOutlet as TemplateRef<OreTemplateOutletContext>, stringTemplateOutletContext);
		} else {
			this._updateContext(stringTemplateOutlet, stringTemplateOutletContext);
		}
	});

	private _recreateView(
		outlet: TemplateRef<OreTemplateOutletContext>,
		context: OreTemplateOutletContext | undefined,
	): void {
		this._viewContainer.clear();
		if (isTemplateRef(outlet)) {
			this._embeddedViewRef = this._viewContainer.createEmbeddedView(outlet, context);
		} else {
			this._embeddedViewRef = this._viewContainer.createEmbeddedView(this._templateRef, this._context);
		}
	}

	private _updateContext(outlet: TemplateRef<void> | T, context: OreTemplateOutletContext | undefined): void {
		const newCtx = isTemplateRef(outlet) ? context : this._context;
		let oldCtx = this._embeddedViewRef?.context;

		if (!oldCtx) {
			oldCtx = newCtx;
		} else if (newCtx && typeof newCtx === 'object') {
			for (const propName of Object.keys(newCtx)) {
				oldCtx[propName] = newCtx[propName];
			}
		}
		this._lastContext = oldCtx;
	}

	static ngTemplateContextGuard<T>(
		_dir: OreTooltipStringTemplateOutlet<T>,
		_ctx: unknown,
	): _ctx is OreTemplateOutletContext {
		return true;
	}

	public ngOnDestroy(): void {
		this._viewEffect.destroy();
		this._viewContainer.clear();
		this._embeddedViewRef = null;
	}
}
