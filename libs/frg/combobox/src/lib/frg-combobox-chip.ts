import type { BooleanInput } from '@angular/cdk/coercion';
import { booleanAttribute, ChangeDetectionStrategy, Component, input } from '@angular/core';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { lucideX } from '@ng-icons/lucide';
import { OreComboboxChip } from '@forge-ui/ore/combobox';
import { classes } from '@forge-ui/frg/utils';
import { FrgComboboxChipRemove } from './frg-combobox-chip-remove';

@Component({
	selector: 'frg-combobox-chip',
	imports: [NgIcon, FrgComboboxChipRemove],
	providers: [provideIcons({ lucideX })],
	changeDetection: ChangeDetectionStrategy.OnPush,
	hostDirectives: [{ directive: OreComboboxChip, inputs: ['value'] }],
	host: { 'data-slot': 'combobox-chip' },
	template: `
		<ng-content />

		@if (showRemove()) {
			<button frgComboboxChipRemove>
				<ng-icon name="lucideX" />
			</button>
		}
	`,
})
export class FrgComboboxChip {
	public readonly showRemove = input<boolean, BooleanInput>(true, { transform: booleanAttribute });

	constructor() {
		classes(
			() =>
				'forge-combobox-chip has-disabled:pointer-events-none has-disabled:cursor-not-allowed has-disabled:opacity-50',
		);
	}
}
