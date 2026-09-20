import { booleanAttribute, computed, Directive, ElementRef, inject, input, OnDestroy, OnInit } from '@angular/core';
import { BooleanInput } from '@angular/cdk/coercion';
import { CorToggleGroup } from './cor-toggle-group';

/**
 * One button in a {@link CorToggleGroup}.
 *
 * The group owns the pressed state, so this does not use CorToggle — two owners of one boolean
 * is how a control ends up disagreeing with itself. It reads `pressed` from the group and asks
 * the group to change it.
 */
@Directive({
	selector: 'button[corToggleGroupItem]',
	exportAs: 'corToggleGroupItem',
	host: {
		type: 'button',
		'[attr.aria-pressed]': 'pressed()',
		'[attr.tabindex]': 'tabIndex()',
		'[attr.data-state]': 'pressed() ? "on" : "off"',
		'[attr.data-disabled]': 'disabled() || null',
		'[attr.disabled]': 'disabled() || null',
		'(click)': 'toggle()',
	},
})
export class CorToggleGroupItem implements OnInit, OnDestroy {
	private readonly _el = inject<ElementRef<HTMLButtonElement>>(ElementRef);
	private readonly _group = inject(CorToggleGroup, { optional: true });

	public get element(): HTMLButtonElement {
		return this._el.nativeElement;
	}

	public readonly value = input<unknown>(null);

	public readonly disabledInput = input<boolean, BooleanInput>(false, {
		alias: 'disabled',
		transform: booleanAttribute,
	});
	public readonly disabled = computed(() => this.disabledInput() || (this._group?.disabled() ?? false));

	public readonly pressed = computed(() => this._group?.isPressed(this.value()) ?? false);

	/** Roving: the group nominates one item, so Tab enters and leaves the set as a whole. */
	protected readonly tabIndex = computed(() => {
		if (this.disabled()) return -1;
		return Object.is(this._group?.focusableValue(), this.value()) ? 0 : -1;
	});

	public ngOnInit(): void {
		this._group?.register(this);
	}

	public ngOnDestroy(): void {
		this._group?.unregister(this);
	}

	public focus(): void {
		this._el.nativeElement.focus();
	}

	public toggle(): void {
		if (this.disabled()) return;
		this._group?.toggle(this.value());
	}
}
