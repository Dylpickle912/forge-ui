import { Component, forwardRef, signal, ViewEncapsulation } from '@angular/core';
import { CorDialog } from '../dialog';
import { provideCorDialogDefaultOptions } from '../dialog/cor-dialog-token';
import { CorPopover } from '../popover/cor-popover';
import type { CorMenuItem } from './cor-menu-item';

/**
 * Headless dropdown menu.
 *
 * Built on the popover, which already owns the overlay, the positioning, dismissal on an
 * outside click and returning focus to the trigger. What a menu adds on top is its own
 * semantics — `role="menu"` over `role="dialog"` — and the keyboard contract that goes with
 * them: a roving focus across items, typeahead, and closing on choose.
 *
 * The item registry lives here rather than on the content, because the content is destroyed
 * and rebuilt every time the menu opens, while the menu itself persists.
 */
@Component({
	selector: 'cor-menu',
	template: '<ng-content />',
	providers: [
		{
			provide: CorDialog,
			useExisting: forwardRef(() => CorMenu),
		},
		provideCorDialogDefaultOptions({
			hasBackdrop: false,
			scrollStrategy: 'reposition',
			closeOnOutsidePointerEvents: true,
		}),
	],
	encapsulation: ViewEncapsulation.None,
	exportAs: 'corMenu',
})
export class CorMenu extends CorPopover {
	private readonly _items = signal<readonly CorMenuItem[]>([]);

	/** Typeahead buffer; cleared after a pause so the next letters start a new search. */
	private _search = '';
	private _searchTimer: ReturnType<typeof setTimeout> | undefined;

	public register(item: CorMenuItem): void {
		this._items.update((current) => this._inDocumentOrder([...current, item]));
	}

	public unregister(item: CorMenuItem): void {
		this._items.update((current) => current.filter((entry) => entry !== item));
	}

	private _inDocumentOrder(items: readonly CorMenuItem[]): CorMenuItem[] {
		return [...items].sort((a, b) => {
			const position = a.element.compareDocumentPosition(b.element);
			if (position & Node.DOCUMENT_POSITION_FOLLOWING) return -1;
			if (position & Node.DOCUMENT_POSITION_PRECEDING) return 1;
			return 0;
		});
	}

	private get _enabled(): CorMenuItem[] {
		return this._items().filter((item) => !item.disabled());
	}

	/** Focus moves between items; the menu itself never holds focus once it is open. */
	public moveFocus(delta: number): void {
		const items = this._enabled;
		if (items.length === 0) return;

		const current = items.findIndex((item) => item.element === document.activeElement);
		const from = current === -1 ? (delta > 0 ? -1 : 0) : current;
		items[(from + delta + items.length) % items.length].focus();
	}

	public focusEdge(edge: 'first' | 'last'): void {
		const items = this._enabled;
		if (items.length === 0) return;
		(edge === 'first' ? items[0] : items[items.length - 1]).focus();
	}

	/**
	 * Typeahead. Letters accumulate for a moment so "se" finds Settings rather than jumping to
	 * the first S and then the first E; repeating one letter cycles the items starting with it,
	 * which is what a native menu does.
	 */
	public typeahead(key: string): void {
		clearTimeout(this._searchTimer);
		this._searchTimer = setTimeout(() => (this._search = ''), 500);

		const repeated = this._search.length > 0 && this._search.split('').every((letter) => letter === key);
		this._search += key.toLowerCase();

		const needle = repeated ? key.toLowerCase() : this._search;
		const items = this._enabled;
		if (items.length === 0) return;

		const start = items.findIndex((item) => item.element === document.activeElement);
		// Start looking after the focused item so repeated letters cycle rather than stick.
		const ordered = [...items.slice(start + 1), ...items.slice(0, start + 1)];
		const match = ordered.find((item) => item.text.toLowerCase().startsWith(needle));
		match?.focus();
	}
}
