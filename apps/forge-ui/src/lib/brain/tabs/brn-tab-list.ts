import { Directive, inject } from '@angular/core';
import { BrnTabs } from './brn-tabs';

/**
 * The strip of tabs.
 *
 * It owns the key bindings rather than the set, because which arrows apply depends on the
 * orientation: a vertical list answers to Up and Down, a horizontal one to Left and Right.
 * Binding all four in both directions would trap the arrow keys a user needs for the page.
 */
@Directive({
	selector: '[brnTabList]',
	exportAs: 'brnTabList',
	host: {
		role: 'tablist',
		'[attr.aria-orientation]': 'tabs.orientation()',
		'(keydown.arrowright)': 'onArrow($event, 1, "horizontal")',
		'(keydown.arrowleft)': 'onArrow($event, -1, "horizontal")',
		'(keydown.arrowdown)': 'onArrow($event, 1, "vertical")',
		'(keydown.arrowup)': 'onArrow($event, -1, "vertical")',
		'(keydown.home)': 'onEdge($event, "first")',
		'(keydown.end)': 'onEdge($event, "last")',
	},
})
export class BrnTabList {
	protected readonly tabs = inject(BrnTabs);

	protected onArrow(event: Event, delta: number, axis: 'horizontal' | 'vertical'): void {
		if (this.tabs.orientation() !== axis) return;

		event.preventDefault();
		this.tabs.moveFocus(delta);
	}

	protected onEdge(event: Event, edge: 'first' | 'last'): void {
		event.preventDefault();
		this.tabs.focusEdge(edge);
	}
}
