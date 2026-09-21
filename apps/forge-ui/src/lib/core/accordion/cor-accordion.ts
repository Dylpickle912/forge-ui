import {
	booleanAttribute,
	computed,
	Directive,
	ElementRef,
	inject,
	input,
	model,
	OnDestroy,
	OnInit,
	output,
	signal,
} from '@angular/core';
import { BooleanInput } from '@angular/cdk/coercion';

/** `single` keeps one section open at a time; `multiple` lets any number be open. */
export type CorAccordionType = 'single' | 'multiple';

let nextId = 0;

/**
 * Headless accordion: a set of collapsible sections with a shared rule about how many can be
 * open.
 *
 * The set owns which sections are open rather than each section owning itself, because in
 * `single` mode opening one has to close another — a decision no individual section can make.
 *
 * The headers are a roving group: Tab moves past the whole accordion and the arrow keys move
 * between headers. Moving focus does not open anything, so a keyboard user can scan the
 * headings without expanding every one on the way past.
 */
@Directive({
	selector: '[corAccordion]',
	exportAs: 'corAccordion',
	host: {
		'[attr.data-disabled]': 'disabled() || null',
		'(keydown.arrowdown)': 'move($event, 1)',
		'(keydown.arrowup)': 'move($event, -1)',
		'(keydown.home)': 'moveTo($event, "first")',
		'(keydown.end)': 'moveTo($event, "last")',
	},
})
export class CorAccordion {
	private readonly _items = signal<readonly CorAccordionItem[]>([]);

	public readonly type = input<CorAccordionType>('single');
	/** A single value in `single` mode, an array in `multiple`. */
	public readonly value = model<unknown>(null);
	/** In `single` mode, whether clicking the open section closes it. */
	public readonly collapsible = input<boolean, BooleanInput>(true, { transform: booleanAttribute });
	public readonly disabled = input<boolean, BooleanInput>(false, { transform: booleanAttribute });

	public readonly changed = output<unknown>();

	private readonly _enabled = computed(() => this._items().filter((item) => !item.disabled()));

	public register(item: CorAccordionItem): void {
		this._items.update((current) => this._inDocumentOrder([...current, item]));
	}

	public unregister(item: CorAccordionItem): void {
		this._items.update((current) => current.filter((entry) => entry !== item));
	}

	private _inDocumentOrder(items: readonly CorAccordionItem[]): CorAccordionItem[] {
		return [...items].sort((a, b) => {
			const position = a.element.compareDocumentPosition(b.element);
			if (position & Node.DOCUMENT_POSITION_FOLLOWING) return -1;
			if (position & Node.DOCUMENT_POSITION_PRECEDING) return 1;
			return 0;
		});
	}

	public isOpen(value: unknown): boolean {
		const current = this.value();
		return this.type() === 'multiple'
			? Array.isArray(current) && current.some((entry) => Object.is(entry, value))
			: Object.is(current, value);
	}

	public toggle(value: unknown): void {
		if (this.disabled()) return;

		let next: unknown;
		if (this.type() === 'multiple') {
			const current = Array.isArray(this.value()) ? (this.value() as unknown[]) : [];
			next = this.isOpen(value) ? current.filter((entry) => !Object.is(entry, value)) : [...current, value];
		} else if (this.isOpen(value)) {
			// Refusing to close the last open section is what `collapsible: false` buys: the
			// accordion always shows something, which suits a set where one panel is the page.
			if (!this.collapsible()) return;
			next = null;
		} else {
			next = value;
		}

		this.value.set(next);
		this.changed.emit(next);
	}

	protected move(event: Event, delta: number): void {
		const items = this._enabled();
		if (this.disabled() || items.length === 0) return;
		event.preventDefault();

		const current = items.findIndex((item) => item.header === document.activeElement);
		const from = current === -1 ? (delta > 0 ? -1 : 0) : current;
		items[(from + delta + items.length) % items.length].focusHeader();
	}

	protected moveTo(event: Event, edge: 'first' | 'last'): void {
		const items = this._enabled();
		if (this.disabled() || items.length === 0) return;
		event.preventDefault();

		(edge === 'first' ? items[0] : items[items.length - 1]).focusHeader();
	}
}

/** One section. */
@Directive({
	selector: '[corAccordionItem]',
	exportAs: 'corAccordionItem',
	host: {
		'[attr.data-state]': 'open() ? "open" : "closed"',
		'[attr.data-disabled]': 'disabled() || null',
	},
})
export class CorAccordionItem implements OnInit, OnDestroy {
	private readonly _el = inject<ElementRef<HTMLElement>>(ElementRef);
	private readonly _accordion = inject(CorAccordion, { optional: true });

	public get element(): HTMLElement {
		return this._el.nativeElement;
	}

	/** Set by the trigger so the set can move focus between headers. */
	public header: HTMLElement | null = null;

	public readonly value = input.required<unknown>({ alias: 'corAccordionItem' });

	public readonly disabledInput = input<boolean, BooleanInput>(false, {
		alias: 'disabled',
		transform: booleanAttribute,
	});
	public readonly disabled = computed(() => this.disabledInput() || (this._accordion?.disabled() ?? false));

	public readonly contentId = `cor-accordion-content-${nextId++}`;
	/**
	 * The header's id, so the region it opens can be labelled by it. A signal because the
	 * trigger replaces it with an id the author put on the button, and the region's binding
	 * has to follow that.
	 */
	public readonly triggerId = signal(`cor-accordion-trigger-${nextId++}`);

	public readonly open = computed(() => this._accordion?.isOpen(this.value()) ?? false);

	public ngOnInit(): void {
		this._accordion?.register(this);
	}

	public ngOnDestroy(): void {
		this._accordion?.unregister(this);
	}

	public focusHeader(): void {
		this.header?.focus();
	}

	public toggle(): void {
		if (this.disabled()) return;
		this._accordion?.toggle(this.value());
	}
}

/**
 * The header button for one section.
 *
 * Every header stays in the tab order, unlike the roving pattern used for tabs and menus. The
 * WAI-ARIA accordion pattern keeps them all tabbable because each header is a real control in
 * the page flow, and arrow keys are an addition rather than a replacement.
 */
@Directive({
	selector: 'button[corAccordionTrigger]',
	exportAs: 'corAccordionTrigger',
	host: {
		type: 'button',
		'[attr.aria-expanded]': 'item.open()',
		'[attr.aria-controls]': 'item.contentId',
		'[id]': 'item.triggerId()',
		'[attr.data-state]': 'item.open() ? "open" : "closed"',
		'[attr.data-disabled]': 'item.disabled() || null',
		'[attr.disabled]': 'item.disabled() || null',
		'(click)': 'item.toggle()',
	},
})
export class CorAccordionTrigger implements OnInit {
	protected readonly item = inject(CorAccordionItem);
	private readonly _el = inject<ElementRef<HTMLElement>>(ElementRef);

	constructor() {
		// Read the authored id in the constructor, before the host binding has written the
		// generated one over it — an id in the template is the author's, and anything else on
		// the page pointing at it must keep working.
		const authored = this._el.nativeElement.id;
		if (authored) this.item.triggerId.set(authored);
	}

	public ngOnInit(): void {
		this.item.header = this._el.nativeElement;
	}
}

/** The region one header controls. */
@Directive({
	selector: '[corAccordionContent]',
	exportAs: 'corAccordionContent',
	host: {
		role: 'region',
		'[id]': 'item.contentId',
		'[attr.aria-labelledby]': 'item.triggerId()',
		'[attr.data-state]': 'item.open() ? "open" : "closed"',
		'[hidden]': '!item.open()',
	},
})
export class CorAccordionContent {
	protected readonly item = inject(CorAccordionItem);
}
