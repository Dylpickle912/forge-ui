import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { lucideCheck } from '@ng-icons/lucide';
import { OreAutocompleteItem } from '@forge-ui/ore/autocomplete';
import { classes } from '@forge-ui/frg/utils';

@Component({
	selector: 'frg-autocomplete-item',
	imports: [NgIcon],
	providers: [provideIcons({ lucideCheck })],
	changeDetection: ChangeDetectionStrategy.OnPush,
	hostDirectives: [{ directive: OreAutocompleteItem, inputs: ['id', 'disabled', 'value'] }],
	host: { 'data-slot': 'autocomplete-item' },
	template: `
		<ng-content />
		@if (_active()) {
			<ng-icon name="lucideCheck" class="forge-autocomplete-item-indicator" aria-hidden="true" />
		}
	`,
})
export class FrgAutocompleteItem {
	private readonly _oreAutocompleteItem = inject(OreAutocompleteItem);

	protected readonly _active = this._oreAutocompleteItem.active;

	constructor() {
		classes(
			() =>
				'forge-autocomplete-item relative flex w-full cursor-default items-center outline-hidden select-none data-disabled:pointer-events-none data-disabled:opacity-50 data-hidden:hidden [&_ng-icon]:pointer-events-none [&_ng-icon]:shrink-0',
		);
	}
}
