import { Directive, ElementRef, Renderer2, effect, inject, signal } from '@angular/core';
import { injectExposesStateProvider } from '@forge-ui/ore/core';
import { classes } from '@forge-ui/frg/utils';

@Directive({
	selector: '[frgPopoverContent],frg-popover-content',
	host: { 'data-slot': 'popover-content' },
})
export class FrgPopoverContent {
	private readonly _stateProvider = injectExposesStateProvider({ host: true });
	public state = this._stateProvider.state ?? signal('closed');
	private readonly _renderer = inject(Renderer2);
	private readonly _element = inject(ElementRef);

	constructor() {
		effect(() => {
			this._renderer.setAttribute(this._element.nativeElement, 'data-state', this.state());
		});

		classes(() => 'forge-popover-content relative flex w-72 flex-col outline-none');
	}
}
