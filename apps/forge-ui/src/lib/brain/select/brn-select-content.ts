import { AfterViewInit, Directive, ElementRef, inject } from '@angular/core';
import { BrnDialogPanel } from '../dialog';
import { provideExposesStateProviderExisting } from '../../helpers/exposes-state';
import { BrnSelect } from './brn-select';

/**
 * Marks the template that becomes the listbox, so the options only exist while it is open.
 * Structural, so its host is the `<ng-template>`; the DOM concerns live on
 * {@link BrnSelectPanel}.
 */
@Directive({
	selector: '[brnSelectContent]',
	exportAs: 'brnSelectContent',
	providers: [provideExposesStateProviderExisting(() => BrnSelectContent)],
})
export class BrnSelectContent<T> extends BrnDialogPanel<T> {}

/** The rendered listbox, which owns the key bindings for the options inside it. */
@Directive({
	selector: '[brnSelectPanel]',
	exportAs: 'brnSelectPanel',
	host: {
		role: 'listbox',
		tabindex: '-1',
		'(keydown.arrowdown)': 'move($event, 1)',
		'(keydown.arrowup)': 'move($event, -1)',
		'(keydown.home)': 'edge($event, "first")',
		'(keydown.end)': 'edge($event, "last")',
		'(keydown)': 'onKey($event)',
	},
})
export class BrnSelectPanel implements AfterViewInit {
	private readonly _select = inject(BrnSelect, { optional: true });
	private readonly _host = inject<ElementRef<HTMLElement>>(ElementRef);

	public get element(): HTMLElement {
		return this._host.nativeElement;
	}

	public ngAfterViewInit(): void {
		// Open onto the chosen option, not the first — a select resumes where it was left.
		queueMicrotask(() => this._select?.focusActive());
	}

	protected move(event: Event, delta: number): void {
		event.preventDefault();
		this._select?.moveFocus(delta);
	}

	protected edge(event: Event, edge: 'first' | 'last'): void {
		event.preventDefault();
		this._select?.focusEdge(edge);
	}

	protected onKey(event: KeyboardEvent): void {
		if (event.ctrlKey || event.metaKey || event.altKey) return;
		if (event.key.length !== 1 || !/\S/.test(event.key)) return;

		event.preventDefault();
		this._select?.typeahead(event.key);
	}
}
