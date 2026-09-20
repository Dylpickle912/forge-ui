import {
	booleanAttribute,
	Directive,
	ElementRef,
	inject,
	input,
	OnDestroy,
	OnInit,
	output,
} from '@angular/core';
import { BooleanInput } from '@angular/cdk/coercion';
import { CorMenu } from './cor-menu';

/**
 * One item in a {@link CorMenu}. Apply it to a `<button>`, so Space and Enter activate it
 * without anything being re-implemented.
 *
 * Choosing an item closes the menu, unless `keepOpen` is set — a menu of toggles the user is
 * likely to flip several of at once should stay put rather than making them reopen it.
 */
@Directive({
	selector: 'button[corMenuItem]',
	exportAs: 'corMenuItem',
	host: {
		type: 'button',
		role: 'menuitem',
		// Items are reached with the arrow keys, never Tab: the menu is one stop, not many.
		tabindex: '-1',
		'[attr.data-disabled]': 'disabled() || null',
		'[attr.disabled]': 'disabled() || null',
		'(click)': 'choose()',
		// Moving the pointer over an item focuses it, so the keyboard and the mouse agree on
		// where "here" is instead of leaving two competing highlights.
		'(mouseenter)': 'focus()',
	},
})
export class CorMenuItem implements OnInit, OnDestroy {
	private readonly _el = inject<ElementRef<HTMLButtonElement>>(ElementRef);
	private readonly _menu = inject(CorMenu, { optional: true });

	public get element(): HTMLButtonElement {
		return this._el.nativeElement;
	}

	/** The item's visible text, used by the menu's typeahead. */
	public get text(): string {
		return this._el.nativeElement.textContent?.trim() ?? '';
	}

	public readonly disabled = input<boolean, BooleanInput>(false, { transform: booleanAttribute });
	/** Keep the menu open after choosing — for a list of toggles. */
	public readonly keepOpen = input<boolean, BooleanInput>(false, { transform: booleanAttribute });

	public readonly selected = output<void>();

	public ngOnInit(): void {
		this._menu?.register(this);
	}

	public ngOnDestroy(): void {
		this._menu?.unregister(this);
	}

	public focus(): void {
		if (this.disabled()) return;
		this._el.nativeElement.focus();
	}

	public choose(): void {
		if (this.disabled()) return;

		this.selected.emit();
		if (!this.keepOpen()) this._menu?.close();
	}
}
