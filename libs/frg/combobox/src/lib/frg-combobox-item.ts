import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { lucideCheck } from '@ng-icons/lucide';
import { OreComboboxItem } from '@forge-ui/ore/combobox';
import { classes } from '@forge-ui/frg/utils';

@Component({
	selector: 'frg-combobox-item',
	imports: [NgIcon],
	providers: [provideIcons({ lucideCheck })],
	changeDetection: ChangeDetectionStrategy.OnPush,
	hostDirectives: [{ directive: OreComboboxItem, inputs: ['id', 'disabled', 'value'] }],
	host: { 'data-slot': 'combobox-item' },
	template: `
		<ng-content />
		@if (_active()) {
			<ng-icon name="lucideCheck" class="forge-combobox-item-indicator" aria-hidden="true" />
		}
	`,
})
export class FrgComboboxItem {
	private readonly _oreComboboxItem = inject(OreComboboxItem);

	protected readonly _active = this._oreComboboxItem.active;

	constructor() {
		classes(
			() =>
				'forge-combobox-item relative flex w-full cursor-default items-center outline-hidden select-none data-disabled:pointer-events-none data-disabled:opacity-50 data-hidden:hidden [&_ng-icon]:pointer-events-none [&_ng-icon]:shrink-0',
		);
	}
}
