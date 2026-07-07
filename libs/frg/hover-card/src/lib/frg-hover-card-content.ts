import { Directive, ElementRef, Renderer2, effect, inject, signal } from '@angular/core';
import { injectExposedSideProvider, injectExposesStateProvider } from '@forge-ui/ore/core';
import { classes } from '@forge-ui/frg/utils';

@Directive({
	selector: '[frgHoverCardContent],frg-hover-card-content',
	host: {
		'data-slot': 'hover-card-content',
	},
})
export class FrgHoverCardContent {
	private readonly _renderer = inject(Renderer2);
	private readonly _element = inject(ElementRef);

	public readonly state = injectExposesStateProvider({ host: true }).state ?? signal('closed').asReadonly();
	public readonly side = injectExposedSideProvider({ host: true }).side ?? signal('bottom').asReadonly();

	constructor() {
		effect(() => {
			this._renderer.setAttribute(this._element.nativeElement, 'data-state', this.state());
			this._renderer.setAttribute(this._element.nativeElement, 'data-side', this.side());
		});

		classes(() => [
			'forge-hover-card-content z-50 outline-none',
			'data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2',
		]);
	}
}
