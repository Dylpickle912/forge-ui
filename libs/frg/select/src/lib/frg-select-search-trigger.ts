import { Directive } from '@angular/core';
import { OreFieldControlDescribedBy } from '@forge-ui/ore/field';
import { OreSelectSearchTrigger } from '@forge-ui/ore/select';
import { classes } from '@forge-ui/frg/utils';

/**
 * Styled search-input trigger for a `frgSelect`. Applied to a raw `<input>` so the developer keeps
 * full control of it — including binding the query with `[formControl]` / `[(ngModel)]` (the
 * underlying `oreSelectSearchTrigger` is a `ControlValueAccessor` over the search string).
 *
 * ```html
 * <frg-select [(value)]="selected">
 *   <input frgSelectSearchTrigger [formControl]="queryCtrl" placeholder="Search…" />
 *   <frg-select-content> … </frg-select-content>
 * </frg-select>
 * ```
 *
 * Filtering the projected items in response to the query is the developer's responsibility.
 */
@Directive({
	selector: 'input[frgSelectSearchTrigger]',
	exportAs: 'frgSelectSearchTrigger',
	hostDirectives: [{ directive: OreSelectSearchTrigger, inputs: ['id', 'forceInvalid'] }, OreFieldControlDescribedBy],
	host: { 'data-slot': 'select-search-trigger' },
})
export class FrgSelectSearchTrigger {
	constructor() {
		classes(
			() =>
				'forge-select-search-trigger placeholder:text-muted-foreground flex h-9 w-full min-w-0 items-center rounded-md border border-input bg-transparent px-3 py-2 text-sm outline-none transition-[color,box-shadow] focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-destructive/20',
		);
	}
}
