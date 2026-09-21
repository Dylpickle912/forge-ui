import { AfterViewInit, Directive, ElementRef, inject } from '@angular/core';
import { BrnDialogPanel } from '../dialog';
import { provideExposesStateProviderExisting } from '../../helpers/exposes-state';
import { BrnMenu } from './brn-menu';

/**
 * Marks the template that becomes the menu's contents, so the items only exist while it is
 * open. Structural, like the popover's.
 *
 * Being structural, its host is the `<ng-template>` and not an element — anything that has to
 * touch the DOM belongs on {@link BrnMenuPanel}, which sits on the rendered element.
 */
@Directive({
	selector: '[brnMenuContent]',
	exportAs: 'brnMenuContent',
	providers: [provideExposesStateProviderExisting(() => BrnMenuContent)],
})
export class BrnMenuContent<T> extends BrnDialogPanel<T> {}

/**
 * The rendered menu surface.
 *
 * It owns the key bindings rather than the items, because a key pressed anywhere in the menu
 * should act on the menu — an item cannot know about its siblings, and binding per item would
 * mean the keys stopped working the moment focus sat on the panel itself.
 */
@Directive({
	selector: '[brnMenuPanel]',
	exportAs: 'brnMenuPanel',
	host: {
		role: 'menu',
		tabindex: '-1',
		'(keydown.arrowdown)': 'move($event, 1)',
		'(keydown.arrowup)': 'move($event, -1)',
		'(keydown.home)': 'edge($event, "first")',
		'(keydown.end)': 'edge($event, "last")',
		'(keydown)': 'onKey($event)',
	},
})
export class BrnMenuPanel implements AfterViewInit {
	private readonly _menu = inject(BrnMenu, { optional: true });
	private readonly _host = inject<ElementRef<HTMLElement>>(ElementRef);

	public get element(): HTMLElement {
		return this._host.nativeElement;
	}

	public ngAfterViewInit(): void {
		// Land on the first item rather than the panel, so the first ArrowDown is not spent
		// just getting in. The items register during their own init, so this waits a turn.
		queueMicrotask(() => this._menu?.focusEdge('first'));
	}

	protected move(event: Event, delta: number): void {
		event.preventDefault();
		this._menu?.moveFocus(delta);
	}

	protected edge(event: Event, edge: 'first' | 'last'): void {
		event.preventDefault();
		this._menu?.focusEdge(edge);
	}

	/** Single printable characters drive the typeahead; everything else is left alone. */
	protected onKey(event: KeyboardEvent): void {
		if (event.ctrlKey || event.metaKey || event.altKey) return;
		if (event.key.length !== 1 || !/\S/.test(event.key)) return;

		event.preventDefault();
		this._menu?.typeahead(event.key);
	}
}
