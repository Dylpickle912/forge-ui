import { BooleanInput, type NumberInput } from '@angular/cdk/coercion';
import {
	booleanAttribute,
	computed,
	Directive,
	ElementRef,
	inject,
	input,
	numberAttribute,
	signal,
} from '@angular/core';
import { OreResizableGroup } from './ore-resizable-group';

let nextId = 0;

@Directive({
	selector: 'ore-resizable-panel, [oreResizablePanel]',
	exportAs: 'oreResizablePanel',
	host: {
		'[attr.data-panel-group-id]': '_panelGroup.id()',
		'[attr.data-panel-id]': 'id()',
		'[attr.data-panel-size]': '_panelSize()',
		'[id]': 'id()',
		'[style.flex]': '_flex()',
		'[style.overflow]': '"hidden"',
		'data-panel': '',
		'data-slot': 'resizable-panel',
	},
})
export class OreResizablePanel {
	/** Unique ID for the panel.   */
	public readonly id = input<string>(`ore-resizable-panel-${++nextId}`);

	/** Reference to the parent {@link OreResizableGroup}. */
	protected readonly _panelGroup = inject(OreResizableGroup);

	/** Host DOM element reference. */
	public readonly el = inject(ElementRef<HTMLElement>);

	/**
	 * The default size of the panel (percentage of container space).
	 * - `undefined` → group decides initial size.
	 * - Number → interpreted as percentage (0–100).
	 */
	public readonly defaultSize = input<number, NumberInput>(undefined, { transform: numberAttribute });

	/** The minimum size this panel can shrink to (percentage). */

	public readonly minSize = input<number, NumberInput>(0, { transform: numberAttribute });

	/**	 The maximum size this panel can grow to (percentage).   */
	public readonly maxSize = input<number, NumberInput>(100, { transform: numberAttribute });

	/** Whether this panel can be collapsed entirely. */
	public readonly collapsible = input<boolean, BooleanInput>(true, { transform: booleanAttribute });

	/** Reactive signal holding the current size of the panel. */
	protected readonly _panelSize = signal<number | undefined>(undefined);

	/**
	 * CSS flex style for this panel, derived from its current size.
	 * Format: `"flex-grow flex-shrink flex-basis"`.
	 *
	 * Before the group synchronizes the layout, falls back to {@link defaultSize} so the panel
	 * paints at its intended size on the very first render instead of briefly flexing to an equal
	 * share (e.g. 50/50) and then snapping to the configured size. Example: `"25 1 0"` means
	 * 25% width (or height in vertical layout).
	 */
	protected readonly _flex = computed(() => {
		const size = this._panelSize() ?? this.defaultSize() ?? 100;
		return `${size} 1 0`;
	});
	/**
	 * Sets the size of the panel.
	 * @param size New size (percentage of container space).
	 */
	public setSize(size: number) {
		this._panelSize.set(size);
	}
}
