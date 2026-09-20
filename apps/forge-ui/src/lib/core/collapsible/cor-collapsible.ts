import {
	booleanAttribute,
	computed,
	Directive,
	ElementRef,
	inject,
	input,
	model,
	output,
	signal,
} from '@angular/core';
import { BooleanInput } from '@angular/cdk/coercion';

let nextId = 0;

/**
 * Headless collapsible: one trigger showing and hiding one region.
 *
 * The region stays in the DOM and is hidden, rather than being removed. That keeps whatever
 * state it holds — a part-filled form, a scroll position — and `hidden` takes it out of the
 * accessibility tree just as thoroughly as removing it would. Use `@if` inside your own
 * content when you actually want it destroyed.
 */
@Directive({
	selector: '[corCollapsible]',
	exportAs: 'corCollapsible',
	host: {
		'[attr.data-state]': 'state()',
		'[attr.data-disabled]': 'disabled() || null',
	},
})
export class CorCollapsible {
	public readonly open = model(false);

	public readonly disabled = input<boolean, BooleanInput>(false, { transform: booleanAttribute });

	public readonly openChanged = output<boolean>();

	/** Shared by the trigger's aria-controls and the region's id. */
	public readonly contentId = `cor-collapsible-${nextId++}`;

	public readonly state = computed<'open' | 'closed'>(() => (this.open() ? 'open' : 'closed'));

	public toggle(): void {
		if (this.disabled()) return;
		this.setOpen(!this.open());
	}

	public setOpen(next: boolean): void {
		if (this.disabled() || next === this.open()) return;

		this.open.set(next);
		this.openChanged.emit(next);
	}
}

/**
 * The control that opens and closes the region. Apply it to a `<button>`, so Space and Enter
 * work without anything being re-implemented.
 */
@Directive({
	selector: 'button[corCollapsibleTrigger]',
	exportAs: 'corCollapsibleTrigger',
	host: {
		type: 'button',
		'[attr.aria-expanded]': 'collapsible.open()',
		'[attr.aria-controls]': 'collapsible.contentId',
		'[attr.data-state]': 'collapsible.state()',
		'[attr.data-disabled]': 'collapsible.disabled() || null',
		'[attr.disabled]': 'collapsible.disabled() || null',
		'(click)': 'collapsible.toggle()',
	},
})
export class CorCollapsibleTrigger {
	protected readonly collapsible = inject(CorCollapsible);
}

/** The region the trigger controls. */
@Directive({
	selector: '[corCollapsibleContent]',
	exportAs: 'corCollapsibleContent',
	host: {
		'[id]': 'collapsible.contentId',
		'[attr.data-state]': 'collapsible.state()',
		'[hidden]': '!collapsible.open()',
	},
})
export class CorCollapsibleContent {
	protected readonly collapsible = inject(CorCollapsible);
	private readonly _el = inject<ElementRef<HTMLElement>>(ElementRef);

	/** Exposed for shell layers that want to animate to a measured height. */
	public readonly element = signal<HTMLElement>(this._el.nativeElement);
}
