import { Directive, effect, ElementRef, inject, input } from '@angular/core';
import { BrnPopoverTrigger } from '../popover/brn-popover-trigger';
import { BrnMenu } from './brn-menu';

/**
 * Opens a {@link BrnMenu}.
 *
 * Same machinery as the popover trigger, but it advertises `aria-haspopup="menu"` so assistive
 * tech announces what is about to appear. ArrowDown and ArrowUp open it too, landing on the
 * first or last item — which is how a native menu button behaves, and how a keyboard user
 * expects to reach the end of a long menu.
 */
@Directive({
	selector: 'button[brnMenuTrigger],button[brnMenuTriggerFor]',
	exportAs: 'brnMenuTrigger',
	host: {
		'aria-haspopup': 'menu',
		'(keydown.arrowdown)': 'openAt($event, "first")',
		'(keydown.arrowup)': 'openAt($event, "last")',
	},
})
export class BrnMenuTrigger extends BrnPopoverTrigger {
	private readonly _element = inject(ElementRef, { host: true });

	public readonly brnMenuTriggerFor = input<BrnMenu | undefined>(undefined, {
		alias: 'brnMenuTriggerFor',
	});

	constructor() {
		super();

		// The popover trigger reads brnPopoverTriggerFor; mirror ours onto it so the menu keeps
		// an alias that says what it opens. This has to be an effect rather than a one-shot in
		// the constructor: inputs are not bound yet at construction time, so reading the menu
		// there gets undefined and the trigger silently never opens anything.
		effect(() => {
			const menu = this.brnMenuTriggerFor();
			if (menu) this.mutableBrnDialogTriggerFor.set(menu);
		});

		// Put focus back on the trigger when the menu closes. Without this a keyboard user is
		// dropped on <body> and has to tab in from the top of the page again — the overlay's
		// own focus restoration does not cover a menu whose items were never tab stops.
		effect(() => {
			const state = this.state();
			const wasOpen = this._wasOpen;
			this._wasOpen = state === 'open';

			if (wasOpen && state !== 'open') {
				this._element.nativeElement.focus({ preventScroll: true });
			}
		});
	}

	private _wasOpen = false;

	protected openAt(event: Event, edge: 'first' | 'last'): void {
		event.preventDefault();

		const menu = this.brnMenuTriggerFor();
		if (!menu) return;

		// stateComputed, not state: state is the controlled-mode input and stays null unless a
		// caller drives it, so guarding on it would re-open a menu that is already open.
		if (menu.stateComputed() !== 'open') menu.open();
		// Wait for the panel to exist before reaching into it.
		queueMicrotask(() => menu.focusEdge(edge));
	}

	public get element(): HTMLElement {
		return this._element.nativeElement;
	}
}
