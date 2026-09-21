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

let nextId = 0;

/**
 * Headless command palette: a filter box over a list of actions.
 *
 * The ARIA pattern is a combobox with a listbox, not a menu. The difference matters: focus
 * stays in the text field the whole time, because the user is typing. The highlighted item is
 * pointed at with `aria-activedescendant` instead, so the arrows move a highlight while the
 * keystrokes keep reaching the input.
 *
 * Filtering is by substring rather than prefix, since nobody remembers whether the entry is
 * called "New project" or "Create project", and the whole point of the control is not having
 * to.
 */
@Directive({
	selector: '[corCommand]',
	exportAs: 'corCommand',
})
export class CorCommand {
	private readonly _items = signal<readonly CorCommandItem[]>([]);

	public readonly query = model('');
	public readonly listId = `cor-command-list-${nextId++}`;

	public readonly selected = output<CorCommandItem>();

	/** The id of the highlighted item, for the input's aria-activedescendant. */
	private readonly _activeId = signal<string | null>(null);
	public readonly activeId = this._activeId.asReadonly();

	public readonly visible = computed(() => {
		const needle = this.query().trim().toLowerCase();
		const items = this._items().filter((item) => !item.disabled());
		if (!needle) return items;

		return items.filter((item) => item.searchText().toLowerCase().includes(needle));
	});

	public readonly empty = computed(() => this.visible().length === 0);

	public register(item: CorCommandItem): void {
		this._items.update((current) => this._inDocumentOrder([...current, item]));
		this._ensureActive();
	}

	public unregister(item: CorCommandItem): void {
		this._items.update((current) => current.filter((entry) => entry !== item));
		this._ensureActive();
	}

	private _inDocumentOrder(items: readonly CorCommandItem[]): CorCommandItem[] {
		return [...items].sort((a, b) => {
			const position = a.element.compareDocumentPosition(b.element);
			if (position & Node.DOCUMENT_POSITION_FOLLOWING) return -1;
			if (position & Node.DOCUMENT_POSITION_PRECEDING) return 1;
			return 0;
		});
	}

	public isActive(item: CorCommandItem): boolean {
		return this._activeId() === item.id;
	}

	/**
	 * Keep something highlighted whenever there is anything to highlight, and move off an item
	 * the moment filtering hides it — otherwise Enter fires a command the user can no longer
	 * see, which is the worst bug a palette can have.
	 */
	public ensureActive(): void {
		this._ensureActive();
	}

	private _ensureActive(): void {
		queueMicrotask(() => {
			const visible = this.visible();
			if (visible.length === 0) {
				this._activeId.set(null);
				return;
			}
			if (!visible.some((item) => item.id === this._activeId())) {
				this._activeId.set(visible[0].id);
			}
		});
	}

	public move(delta: number): void {
		const visible = this.visible();
		if (visible.length === 0) return;

		const current = visible.findIndex((item) => item.id === this._activeId());
		const from = current === -1 ? (delta > 0 ? -1 : 0) : current;
		const next = visible[(from + delta + visible.length) % visible.length];

		this._activeId.set(next.id);
		next.scrollIntoView();
	}

	public moveToEdge(edge: 'first' | 'last'): void {
		const visible = this.visible();
		if (visible.length === 0) return;

		const target = edge === 'first' ? visible[0] : visible[visible.length - 1];
		this._activeId.set(target.id);
		target.scrollIntoView();
	}

	public setActive(item: CorCommandItem): void {
		this._activeId.set(item.id);
	}

	public runActive(): void {
		const item = this.visible().find((entry) => entry.id === this._activeId());
		if (item) this.run(item);
	}

	public run(item: CorCommandItem): void {
		if (item.disabled()) return;
		this.selected.emit(item);
		item.selected.emit();
	}
}

/**
 * The filter box.
 *
 * A real `<input>` holding focus throughout, with the arrows intercepted so they move the
 * highlight rather than the caret.
 */
@Directive({
	selector: 'input[corCommandInput]',
	exportAs: 'corCommandInput',
	host: {
		type: 'text',
		role: 'combobox',
		autocomplete: 'off',
		autocorrect: 'off',
		spellcheck: 'false',
		'aria-expanded': 'true',
		'aria-autocomplete': 'list',
		'[attr.aria-controls]': 'command.listId',
		'[attr.aria-activedescendant]': 'command.activeId()',
		'[value]': 'command.query()',
		'(input)': 'onInput($event)',
		'(keydown.arrowdown)': 'onKey($event, 1)',
		'(keydown.arrowup)': 'onKey($event, -1)',
		'(keydown.home)': 'onEdge($event, "first")',
		'(keydown.end)': 'onEdge($event, "last")',
		'(keydown.enter)': 'onEnter($event)',
	},
})
export class CorCommandInput {
	protected readonly command = inject(CorCommand);

	protected onInput(event: Event): void {
		this.command.query.set((event.target as HTMLInputElement).value);
		this.command.ensureActive();
	}

	protected onKey(event: Event, delta: number): void {
		event.preventDefault();
		this.command.move(delta);
	}

	protected onEdge(event: Event, edge: 'first' | 'last'): void {
		event.preventDefault();
		this.command.moveToEdge(edge);
	}

	protected onEnter(event: Event): void {
		event.preventDefault();
		this.command.runActive();
	}
}

/** The results list. */
@Directive({
	selector: '[corCommandList]',
	exportAs: 'corCommandList',
	host: {
		role: 'listbox',
		'[id]': 'command.listId',
	},
})
export class CorCommandList {
	protected readonly command = inject(CorCommand);
}

/** One command. */
@Directive({
	selector: '[corCommandItem]',
	exportAs: 'corCommandItem',
	host: {
		role: 'option',
		'[id]': 'id',
		'[attr.aria-selected]': 'active()',
		'[attr.aria-disabled]': 'disabled() || null',
		'[attr.data-active]': 'active() || null',
		'[hidden]': '!matches()',
		'(click)': 'command.run(this)',
		'(mousemove)': 'command.setActive(this)',
	},
})
export class CorCommandItem implements OnInit, OnDestroy {
	private readonly _el = inject<ElementRef<HTMLElement>>(ElementRef);
	protected readonly command = inject(CorCommand);
	/** The enclosing group, if there is one, so it can hide itself when nothing here matches. */
	private readonly _group = inject(CorCommandGroup, { optional: true, skipSelf: true });

	/**
	 * An id the author already put on the element wins, so an `id` in the template is not
	 * silently overwritten by the one generated here for `aria-activedescendant`.
	 */
	public readonly id = this._el.nativeElement.id || `cor-command-item-${nextId++}`;

	public get element(): HTMLElement {
		return this._el.nativeElement;
	}

	/**
	 * What the filter matches against. Falls back to the item's own text, so a plain entry
	 * needs no configuration, but can be set to include synonyms and keywords the label does
	 * not show.
	 */
	public readonly value = input<string | undefined>(undefined, { alias: 'corCommandItem' });
	public readonly disabled = input<boolean, BooleanInput>(false, { transform: booleanAttribute });

	public readonly selected = output<void>();

	public readonly searchText = computed(() => this.value() ?? this._el.nativeElement.textContent?.trim() ?? '');

	public readonly active = computed(() => this.command.isActive(this));
	public readonly matches = computed(() => this.command.visible().some((item) => item === this));

	public ngOnInit(): void {
		this.command.register(this);
		this._group?.register(this);
	}

	public ngOnDestroy(): void {
		this.command.unregister(this);
		this._group?.unregister(this);
	}

	public scrollIntoView(): void {
		this._el.nativeElement.scrollIntoView({ block: 'nearest' });
	}
}

/**
 * A heading over a run of items, hidden when filtering leaves the group empty — so a label is
 * never left floating over empty space.
 *
 * Emptiness is derived from the items that registered with this group, not by querying the
 * DOM for visible options. A DOM query runs before Angular has applied the new `hidden`
 * attributes, so it reads the previous render: filtering to a term that matched exactly one
 * group hid every group, including the one with the match in it.
 */
@Directive({
	selector: '[corCommandGroup]',
	exportAs: 'corCommandGroup',
	host: {
		role: 'group',
		'[hidden]': 'isEmpty()',
	},
})
export class CorCommandGroup {
	private readonly _members = signal<readonly CorCommandItem[]>([]);

	public register(item: CorCommandItem): void {
		this._members.update((current) => [...current, item]);
	}

	public unregister(item: CorCommandItem): void {
		this._members.update((current) => current.filter((entry) => entry !== item));
	}

	protected readonly isEmpty = computed(() => !this._members().some((item) => item.matches()));
}
