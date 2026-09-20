import { computed, Directive, input, model, output, signal } from '@angular/core';
// Type-only: tabs register themselves, so there is no runtime cycle.
import type { CorTab } from './cor-tab';

/**
 * Whether moving focus also selects.
 *
 * `automatic` is the default and what most tab sets want: arrowing through them shows each
 * panel as you land on it. `manual` is for panels that are expensive to render or that fetch —
 * there, arrow to move and Enter or Space to commit, so scrolling through five tabs does not
 * fire five requests.
 */
export type CorTabsActivationMode = 'automatic' | 'manual';

export type CorTabsOrientation = 'horizontal' | 'vertical';

/**
 * Headless tab set: owns which tab is selected and the keyboard contract for the list.
 *
 * One tab stop for the whole list — Tab moves into the selected tab and then out to the panel,
 * rather than walking every tab.
 */
@Directive({
	selector: '[corTabs]',
	exportAs: 'corTabs',
})
export class CorTabs {
	private readonly _tabs = signal<readonly CorTab[]>([]);

	/** The selected tab's value. */
	public readonly value = model<string | null>(null);
	public readonly activationMode = input<CorTabsActivationMode>('automatic');
	public readonly orientation = input<CorTabsOrientation>('horizontal');

	public readonly changed = output<string>();

	private readonly _enabled = computed(() => this._tabs().filter((tab) => !tab.disabled()));

	/** Falls back to the first enabled tab, so a set with no value still shows something. */
	public readonly activeValue = computed(() => {
		const current = this.value();
		if (current && this._enabled().some((tab) => tab.value() === current)) return current;
		return this._enabled()[0]?.value() ?? null;
	});

	/**
	 * Tab and panel ids are brokered here rather than derived independently on both sides.
	 * Each may carry an id its author set, so neither can guess the other's — they look it up.
	 */
	private readonly _panelIds = signal<ReadonlyMap<string, string>>(new Map());

	public register(tab: CorTab): void {
		this._tabs.update((current) => this._inDocumentOrder([...current, tab]));
	}

	public unregister(tab: CorTab): void {
		this._tabs.update((current) => current.filter((entry) => entry !== tab));
	}

	public registerPanel(value: string, id: string): void {
		this._panelIds.update((current) => new Map(current).set(value, id));
	}

	public unregisterPanel(value: string): void {
		this._panelIds.update((current) => {
			const next = new Map(current);
			next.delete(value);
			return next;
		});
	}

	/** The panel's real id, once it has registered one. */
	public panelIdFor(value: string): string | null {
		return this._panelIds().get(value) ?? null;
	}

	/** The tab's real id, for the panel's aria-labelledby. */
	public tabIdFor(value: string): string | null {
		return this._tabs().find((tab) => tab.value() === value)?.tabId() ?? null;
	}

	private _inDocumentOrder(tabs: readonly CorTab[]): CorTab[] {
		return [...tabs].sort((a, b) => {
			const position = a.element.compareDocumentPosition(b.element);
			if (position & Node.DOCUMENT_POSITION_FOLLOWING) return -1;
			if (position & Node.DOCUMENT_POSITION_PRECEDING) return 1;
			return 0;
		});
	}

	public select(value: string): void {
		if (value === this.value()) return;
		this.value.set(value);
		this.changed.emit(value);
	}

	/** Called by the tab list, which owns the key bindings for the right orientation. */
	public moveFocus(delta: number): void {
		const tabs = this._enabled();
		if (tabs.length === 0) return;

		const current = tabs.findIndex((tab) => tab.element === document.activeElement);
		const from = current === -1 ? (delta > 0 ? -1 : 0) : current;
		const next = tabs[(from + delta + tabs.length) % tabs.length];

		next.focus();
		if (this.activationMode() === 'automatic') this.select(next.value());
	}

	public focusEdge(edge: 'first' | 'last'): void {
		const tabs = this._enabled();
		if (tabs.length === 0) return;

		const target = edge === 'first' ? tabs[0] : tabs[tabs.length - 1];
		target.focus();
		if (this.activationMode() === 'automatic') this.select(target.value());
	}
}
