import { DOCUMENT } from '@angular/common';
import {
	booleanAttribute,
	computed,
	Directive,
	effect,
	ElementRef,
	inject,
	input,
	OnDestroy,
	OnInit,
} from '@angular/core';
import { BooleanInput } from '@angular/cdk/coercion';
import { CorRadioGroup } from './cor-radio-group';

/**
 * One option in a {@link CorRadioGroup}.
 *
 * Like the checkbox, this is not a native input, so the things a native control would have
 * given for free are put back here: a roving `tabindex`, Space to select, and click forwarding
 * from a `label[for]`, which only works on labelable elements natively.
 *
 * Selecting is one-way. A radio has no "unselect" — the only way out of a choice is into
 * another one, which is exactly what separates it from a checkbox.
 */
@Directive({
	selector: '[corRadio]',
	exportAs: 'corRadio',
	host: {
		role: 'radio',
		'[attr.tabindex]': 'tabIndex()',
		'[attr.aria-checked]': 'checked()',
		'[attr.aria-disabled]': 'disabled() || null',
		'[attr.data-state]': 'checked() ? "checked" : "unchecked"',
		'[attr.data-disabled]': 'disabled() || null',
		'(click)': 'select()',
		'(keydown.space)': 'onSpace($event)',
	},
})
export class CorRadio implements OnInit, OnDestroy {
	private readonly _el = inject<ElementRef<HTMLElement>>(ElementRef);
	private readonly _document = inject(DOCUMENT);
	private readonly _group = inject(CorRadioGroup, { optional: true });

	/** The group sorts its registered options by this, so arrow keys follow document order. */
	public get element(): HTMLElement {
		return this._el.nativeElement;
	}

	public readonly value = input<unknown>(null);

	public readonly disabledInput = input<boolean, BooleanInput>(false, {
		alias: 'disabled',
		transform: booleanAttribute,
	});
	/** An option is disabled in its own right, or because the whole group is. */
	public readonly disabled = computed(() => this.disabledInput() || (this._group?.disabled() ?? false));

	public readonly checked = computed(() => Object.is(this._group?.value(), this.value()));

	/**
	 * Roving: the group nominates exactly one radio as the tab stop, so Tab enters and leaves
	 * the whole group rather than walking every option.
	 */
	protected readonly tabIndex = computed(() => {
		if (this.disabled()) return -1;
		return Object.is(this._group?.focusableValue(), this.value()) ? 0 : -1;
	});

	constructor() {
		// `<label for>` does not forward to a custom element, so wire the matching label up.
		effect((onCleanup) => {
			const id = this._el.nativeElement.getAttribute('id');
			if (!id) return;

			const label = this._document.querySelector<HTMLLabelElement>(`label[for="${CSS.escape(id)}"]`);
			if (!label) return;

			const forward = (event: MouseEvent) => {
				if (event.target instanceof Node && this._el.nativeElement.contains(event.target)) return;
				this._el.nativeElement.focus();
				this.select();
			};

			label.addEventListener('click', forward);
			onCleanup(() => label.removeEventListener('click', forward));
		});
	}

	public ngOnInit(): void {
		this._group?.register(this);
	}

	public ngOnDestroy(): void {
		this._group?.unregister(this);
	}

	public focus(): void {
		this._el.nativeElement.focus();
	}

	public select(): void {
		if (this.disabled()) return;
		this._group?.select(this.value());
	}

	protected onSpace(event: Event): void {
		event.preventDefault();
		this.select();
	}
}
