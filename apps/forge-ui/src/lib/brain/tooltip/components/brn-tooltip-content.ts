import {
	Component,
	ElementRef,
	inject,
	OnDestroy,
	PLATFORM_ID,
	Renderer2,
	signal,
	TemplateRef,
	viewChild
} from '@angular/core';
import { isPlatformBrowser, NgTemplateOutlet } from '@angular/common';
import { Subject } from 'rxjs';

@Component({
	selector: 'brn-tooltip-content',
	imports: [
		NgTemplateOutlet
	],
	template: `
		<div
			(mouseenter)="_contentHovered.set(true)"
			(mouseleave)="_contentHovered.set(false)"
			[class]="tooltipClasses()"
			[style.visibility]="'hidden'"
			#tooltip>
			@if (isTypeOfString(content())) {
				{{ content() }}
			} @else {
				<ng-container [ngTemplateOutlet]="$any(content())" />
			}
		</div>
	`,
	host: {
		'[style.zoom]': 'isVisible() ? 1 : null',
		'(mouseleave)': 'handleMouseLeave($event)',
		'aria-hidden': 'true',
		class: 'p-1',
	}
})
export class BrnTooltipContent implements OnDestroy {
	private readonly _isBrowser = isPlatformBrowser(inject(PLATFORM_ID));
	private readonly _renderer2 = inject(Renderer2);

	protected readonly _contentHovered = signal(false);

	public readonly tooltipClasses = signal('');
	public readonly side = signal<string>('above');

	public content = signal<string | TemplateRef<unknown> | null>(null);

	private _showTimeoutId: ReturnType<typeof setTimeout> | undefined;
	private _hideTimeoutId: ReturnType<typeof setTimeout> | undefined;
	private _animateTimeoutId: ReturnType<typeof setTimeout> | undefined;

	public triggerElement?: HTMLElement;

	public mouseLeaveHideDelay = 0;
	public exitAnimationDuration = 0;

	public readonly tooltip = viewChild('tooltip', {
		read: ElementRef<HTMLElement>,
	});

	private _closeOnInteraction = false;

	private _isVisible = false;

	private readonly _onHide = new Subject<void>();
	public readonly afterHidden = this._onHide.asObservable();

	public show(delay: number): void {
		if (this._hideTimeoutId !== null) {
			clearTimeout(this._hideTimeoutId);
		}
		if (this._animateTimeoutId !== null) {
			clearTimeout(this._animateTimeoutId);
		}
		this._showTimeoutId = setTimeout(() => {
			this.toggleDataAttributes(true, this.side());
			this.toggleVisibility(true);
			this._showTimeoutId = undefined;
		}, delay);
	}

	public hide(delay: number, exitAnimationDuration: number): void {
		if (this._showTimeoutId !== null) {
			clearTimeout(this._showTimeoutId);
		}

		this._animateTimeoutId = setTimeout(() => {
			this._animateTimeoutId = undefined;
			if (this._contentHovered()) return;
			this.toggleDataAttributes(false, this.side());
		}, Math.max(delay, 0));

		this._hideTimeoutId = setTimeout(() => {
			this._hideTimeoutId = undefined;
			if (this._contentHovered()) return;
			this.toggleVisibility(false);
		}, delay + exitAnimationDuration);
	}

	public isVisible(): boolean {
		return this._isVisible;
	}

	public ngOnDestroy(): void {
		this.cancelPendingAnimations();
		this._onHide.complete();
		this.triggerElement = undefined;
	}

	public isTypeOfString(content: unknown): content is string {
		return typeof content === 'string';
	}

	public handleBodyInteraction(): void {
		if (this._closeOnInteraction) {
			this.hide(0, 0);
		}
	}

	public handleMouseLeave({ relatedTarget }: MouseEvent): void {
		if (!relatedTarget || !this.triggerElement?.contains(relatedTarget as Node)) {
			if (this.isVisible()) {
				this.hide(this.mouseLeaveHideDelay, this.exitAnimationDuration);
			} else {
				this.finalize(false);
			}
		}
		this._contentHovered.set(false);
	}

	public cancelPendingAnimations(): void {
		if (this._showTimeoutId !== null) {
			clearTimeout(this._showTimeoutId);
		}

		if (this._hideTimeoutId !== null) {
			clearTimeout(this._hideTimeoutId);
		}

		this._showTimeoutId = this._hideTimeoutId = undefined;
	}

	private finalize(toVisible: boolean): void {
		if (toVisible) {
			this._closeOnInteraction = true;
		} else if (!this.isVisible()) {
			this._onHide.next();
		}
	}

	private toggleVisibility(isVisible: boolean): void {
		const tooltip = this.tooltip()?.nativeElement;
		if (!tooltip || !this._isBrowser) return;
		this._renderer2.setStyle(tooltip, 'visibility', isVisible ? 'visible' : 'hidden');
		if (isVisible) {
			this._renderer2.removeStyle(tooltip, 'display');
		} else {
			this._renderer2.setStyle(tooltip, 'display', 'none');
		}
		this._isVisible = isVisible;
	}

	private toggleDataAttributes(isVisible: boolean, side: string): void {
		const tooltip = this.tooltip()?.nativeElement;
		if (!tooltip || !this._isBrowser) return;
		this._renderer2.setAttribute(tooltip, 'data-side', side);
		this._renderer2.setAttribute(tooltip, 'data-state', isVisible ? 'open' : 'closed');
	}
}
