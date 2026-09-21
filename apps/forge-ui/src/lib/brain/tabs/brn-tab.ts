import {
	booleanAttribute,
	computed,
	Directive,
	ElementRef,
	inject,
	input,
	OnDestroy,
	OnInit,
} from '@angular/core';
import { BooleanInput } from '@angular/cdk/coercion';
import { BrnTabs } from './brn-tabs';

/**
 * One tab in a {@link BrnTabs} set. Apply it to a `<button>`, so Space and Enter activate it
 * without anything being re-implemented.
 *
 * `aria-controls` points at the panel with the matching value; the panel names itself back
 * with `aria-labelledby`, which is what lets a screen reader move between the two.
 */
@Directive({
	selector: 'button[brnTab]',
	exportAs: 'brnTab',
	host: {
		type: 'button',
		role: 'tab',
		'[id]': 'tabId()',
		'[attr.aria-selected]': 'selected()',
		'[attr.aria-controls]': 'panelId()',
		'[attr.tabindex]': 'selected() && !disabled() ? 0 : -1',
		'[attr.data-state]': 'selected() ? "active" : "inactive"',
		'[attr.data-disabled]': 'disabled() || null',
		'[attr.disabled]': 'disabled() || null',
		'(click)': 'select()',
	},
})
export class BrnTab implements OnInit, OnDestroy {
	private readonly _el = inject<ElementRef<HTMLButtonElement>>(ElementRef);
	private readonly _tabs = inject(BrnTabs);

	public get element(): HTMLButtonElement {
		return this._el.nativeElement;
	}

	public readonly value = input.required<string>();
	public readonly disabled = input<boolean, BooleanInput>(false, { transform: booleanAttribute });

	public readonly selected = computed(() => this._tabs.activeValue() === this.value());

	/**
	 * An id the author put on the element wins. The pairing between a tab and its panel needs
	 * stable ids, but generating one unconditionally would silently overwrite the id someone
	 * set to link to this tab — so only fall back to a generated one.
	 */
	private readonly _authoredId = this._el.nativeElement.getAttribute('id');

	public readonly tabId = computed(() => this._authoredId ?? `brn-tab-${this.value()}`);
	protected readonly panelId = computed(() => this._tabs.panelIdFor(this.value()));

	public ngOnInit(): void {
		this._tabs.register(this);
	}

	public ngOnDestroy(): void {
		this._tabs.unregister(this);
	}

	public focus(): void {
		this._el.nativeElement.focus();
	}

	public select(): void {
		if (this.disabled()) return;
		this._tabs.select(this.value());
	}
}
