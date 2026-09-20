import { computed, Directive, effect, ElementRef, inject, input, OnDestroy } from '@angular/core';
import { CorTabs } from './cor-tabs';

/**
 * The panel belonging to one tab.
 *
 * It carries `tabindex="0"` while active, so a panel whose content is not itself focusable is
 * still reachable — Tab goes from the tab strip straight into the panel, which is the whole
 * point of the pattern.
 *
 * Inactive panels stay in the DOM and are hidden. That keeps their state — a half-filled form,
 * a scroll position — and `hidden` takes them out of the accessibility tree just as removing
 * them would. Use `@if` in your own template if you need them destroyed instead.
 */
@Directive({
	selector: '[corTabPanel]',
	exportAs: 'corTabPanel',
	host: {
		role: 'tabpanel',
		'[id]': 'panelId()',
		'[attr.aria-labelledby]': 'tabId()',
		'[attr.tabindex]': 'active() ? 0 : null',
		'[attr.data-state]': 'active() ? "active" : "inactive"',
		'[hidden]': '!active()',
	},
})
export class CorTabPanel implements OnDestroy {
	private readonly _el = inject<ElementRef<HTMLElement>>(ElementRef);
	private readonly _tabs = inject(CorTabs);

	public readonly value = input.required<string>({ alias: 'corTabPanel' });

	public readonly active = computed(() => this._tabs.activeValue() === this.value());

	/** As with the tab: an authored id wins, and the generated one is only a fallback. */
	private readonly _authoredId = this._el.nativeElement.getAttribute('id');

	protected readonly panelId = computed(() => this._authoredId ?? `cor-tabpanel-${this.value()}`);
	protected readonly tabId = computed(() => this._tabs.tabIdFor(this.value()));

	constructor() {
		// Publish this panel's id so its tab can point aria-controls at it.
		effect(() => this._tabs.registerPanel(this.value(), this.panelId()));
	}

	public ngOnDestroy(): void {
		this._tabs.unregisterPanel(this.value());
	}
}
