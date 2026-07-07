import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { lucideCheck } from '@ng-icons/lucide';
import { OreSelectItem } from '@forge-ui/ore/select';
import { classes } from '@forge-ui/frg/utils';

@Component({
	selector: 'frg-select-item',
	imports: [NgIcon],
	providers: [provideIcons({ lucideCheck })],
	changeDetection: ChangeDetectionStrategy.OnPush,
	hostDirectives: [{ directive: OreSelectItem, inputs: ['id', 'disabled', 'value'] }],
	host: { 'data-slot': 'select-item' },
	template: `
		<ng-content />
		@if (_active()) {
			<ng-icon name="lucideCheck" class="forge-select-item-indicator" aria-hidden="true" />
		}
	`,
})
export class FrgSelectItem {
	private readonly _oreSelectItem = inject(OreSelectItem);

	protected readonly _active = this._oreSelectItem.active;

	constructor() {
		classes(
			() =>
				'forge-select-item relative flex w-full cursor-default items-center outline-hidden select-none data-disabled:pointer-events-none data-disabled:opacity-50 [&_ng-icon]:pointer-events-none [&_ng-icon]:shrink-0',
		);
	}
}
