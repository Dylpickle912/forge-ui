import { BooleanInput } from '@angular/cdk/coercion';
import { booleanAttribute, ChangeDetectionStrategy, Component, input } from '@angular/core';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { lucideSearch, lucideX } from '@ng-icons/lucide';
import { OreAutocompleteAnchor, OreAutocompleteClear, OreAutocompleteInput } from '@forge-ui/ore/autocomplete';
import { FrgInputGroup, FrgInputGroupImports } from '@forge-ui/frg/input-group';
import { classes } from '@forge-ui/frg/utils';

@Component({
	selector: 'frg-autocomplete-input',
	imports: [FrgInputGroupImports, NgIcon, OreAutocompleteClear, OreAutocompleteInput],
	providers: [provideIcons({ lucideSearch, lucideX })],
	changeDetection: ChangeDetectionStrategy.OnPush,
	hostDirectives: [OreAutocompleteAnchor, FrgInputGroup],
	template: `
		<input
			oreAutocompleteInput
			#autocompleteInput="oreAutocompleteInput"
			frgInputGroupInput
			[id]="inputId()"
			[placeholder]="placeholder()"
			[aria-invalid]="ariaInvalidOverride()"
			[forceInvalid]="forceInvalid()"
		/>

		@if (showSearch()) {
			<frg-input-group-addon>
				<ng-icon name="lucideSearch" [class.opacity-50]="autocompleteInput.disabled()" />
			</frg-input-group-addon>
		}

		@if (showClear()) {
			<frg-input-group-addon align="inline-end">
				<button
					*oreAutocompleteClear
					frgInputGroupButton
					data-slot="autocomplete-clear"
					[disabled]="autocompleteInput.disabled()"
					size="icon-xs"
					variant="ghost"
				>
					<ng-icon name="lucideX" />
				</button>
			</frg-input-group-addon>
		}
		<ng-content />
	`,
})
export class FrgAutocompleteInput {
	private static _id = 0;

	public readonly inputId = input<string>(`frg-autocomplete-input-${FrgAutocompleteInput._id++}`);

	public readonly placeholder = input<string>('');

	public readonly showSearch = input<boolean, BooleanInput>(true, { transform: booleanAttribute });
	public readonly showClear = input<boolean, BooleanInput>(false, { transform: booleanAttribute });

	/** Forces the invalid state visually, regardless of form control state. */
	public readonly forceInvalid = input<boolean, BooleanInput>(false, { transform: booleanAttribute });

	/** Manual override for aria-invalid. When not set, auto-detects from the parent autocomplete error state. */
	public readonly ariaInvalidOverride = input<boolean | undefined, BooleanInput>(undefined, {
		transform: (v: BooleanInput) => (v === '' || v === undefined ? undefined : booleanAttribute(v)),
		alias: 'aria-invalid',
	});

	constructor() {
		classes(() => 'w-auto');
	}
}
