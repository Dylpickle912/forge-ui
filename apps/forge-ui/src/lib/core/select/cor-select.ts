import { Component, forwardRef, model, output, signal, ViewEncapsulation } from '@angular/core';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';
import { CorDialog } from '../dialog';
import { provideCorDialogDefaultOptions } from '../dialog/cor-dialog-token';
import { CorPopover } from '../popover/cor-popover';
import type { CorSelectOption } from './cor-select-option';

/**
 * Headless select: a listbox on an overlay.
 *
 * Built on the Popover for the overlay and positioning, as Menu is, but the two are not the
 * same control and do not behave the same way. A menu performs an action and closes; a select
 * holds a value, so it opens onto the *current* option rather than the first, and it reports
 * that value back through a ControlValueAccessor.
 */
@Component({
	selector: 'cor-select',
	template: '<ng-content />',
	providers: [
		{
			provide: CorDialog,
			useExisting: forwardRef(() => CorSelect),
		},
		{
			provide: NG_VALUE_ACCESSOR,
			useExisting: forwardRef(() => CorSelect),
			multi: true,
		},
		provideCorDialogDefaultOptions({
			hasBackdrop: false,
			scrollStrategy: 'reposition',
			closeOnOutsidePointerEvents: true,
		}),
	],
	encapsulation: ViewEncapsulation.None,
	exportAs: 'corSelect',
})
export class CorSelect extends CorPopover implements ControlValueAccessor {
	private readonly _options = signal<readonly CorSelectOption[]>([]);

	public readonly value = model<unknown>(null);
	public readonly changed = output<unknown>();

	/** Set by the form when the control is disabled through it rather than by input. */
	public readonly formDisabled = signal(false);

	private _search = '';
	private _searchTimer: ReturnType<typeof setTimeout> | undefined;

	private _onChange: (value: unknown) => void = () => undefined;
	private _onTouched: () => void = () => undefined;

	public register(option: CorSelectOption): void {
		this._options.update((current) => this._inDocumentOrder([...current, option]));
	}

	public unregister(option: CorSelectOption): void {
		this._options.update((current) => current.filter((entry) => entry !== option));
	}

	private _inDocumentOrder(options: readonly CorSelectOption[]): CorSelectOption[] {
		return [...options].sort((a, b) => {
			const position = a.element.compareDocumentPosition(b.element);
			if (position & Node.DOCUMENT_POSITION_FOLLOWING) return -1;
			if (position & Node.DOCUMENT_POSITION_PRECEDING) return 1;
			return 0;
		});
	}

	private get _enabled(): CorSelectOption[] {
		return this._options().filter((option) => !option.disabled());
	}

	/**
	 * The chosen option's text, once that option has been rendered.
	 *
	 * The options live in the overlay template, so none of them exist until the select has
	 * been opened at least once — before that there is no text to read and this is null. When
	 * your options come from data you already hold, render the trigger's label from that data
	 * instead of from here; this is a convenience for static option lists, not a substitute
	 * for knowing your own values.
	 */
	public readonly selectedLabel = signal<string | null>(null);

	public isSelected(value: unknown): boolean {
		return Object.is(this.value(), value);
	}

	public select(value: unknown, label: string): void {
		this.value.set(value);
		this.selectedLabel.set(label);
		this._onChange(value);
		this._onTouched();
		this.changed.emit(value);
		this.close();
	}

	/** Open onto what is currently chosen — a select resumes, it does not restart. */
	public focusActive(): void {
		const options = this._enabled;
		if (options.length === 0) return;

		const selected = options.find((option) => this.isSelected(option.value()));
		(selected ?? options[0]).focus();
	}

	public moveFocus(delta: number): void {
		const options = this._enabled;
		if (options.length === 0) return;

		const current = options.findIndex((option) => option.element === document.activeElement);
		const from = current === -1 ? (delta > 0 ? -1 : 0) : current;
		options[(from + delta + options.length) % options.length].focus();
	}

	public focusEdge(edge: 'first' | 'last'): void {
		const options = this._enabled;
		if (options.length === 0) return;
		(edge === 'first' ? options[0] : options[options.length - 1]).focus();
	}

	public typeahead(key: string): void {
		clearTimeout(this._searchTimer);
		this._searchTimer = setTimeout(() => (this._search = ''), 500);

		const repeated = this._search.length > 0 && this._search.split('').every((letter) => letter === key);
		this._search += key.toLowerCase();

		const needle = repeated ? key.toLowerCase() : this._search;
		const options = this._enabled;
		if (options.length === 0) return;

		const start = options.findIndex((option) => option.element === document.activeElement);
		const ordered = [...options.slice(start + 1), ...options.slice(0, start + 1)];
		ordered.find((option) => option.text.toLowerCase().startsWith(needle))?.focus();
	}

	public writeValue(value: unknown): void {
		this.value.set(value);
		// The label is refreshed by whichever option matches, once they have registered.
		queueMicrotask(() => {
			const match = this._options().find((option) => this.isSelected(option.value()));
			this.selectedLabel.set(match?.text ?? null);
		});
	}

	public registerOnChange(fn: (value: unknown) => void): void {
		this._onChange = fn;
	}

	public registerOnTouched(fn: () => void): void {
		this._onTouched = fn;
	}

	public setDisabledState(isDisabled: boolean): void {
		this.formDisabled.set(isDisabled);
	}
}
