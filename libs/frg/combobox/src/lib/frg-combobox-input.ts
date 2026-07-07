import { BooleanInput } from '@angular/cdk/coercion';
import { booleanAttribute, ChangeDetectionStrategy, Component, input } from '@angular/core';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { lucideChevronDown, lucideX } from '@ng-icons/lucide';
import { OreComboboxAnchor, OreComboboxImports, OreComboboxPopoverTrigger } from '@forge-ui/ore/combobox';
import { FrgInputGroup, FrgInputGroupImports } from '@forge-ui/frg/input-group';
import { classes } from '@forge-ui/frg/utils';

@Component({
	selector: 'frg-combobox-input',
	imports: [FrgInputGroupImports, NgIcon, OreComboboxImports, OreComboboxPopoverTrigger],
	providers: [provideIcons({ lucideChevronDown, lucideX })],
	changeDetection: ChangeDetectionStrategy.OnPush,
	hostDirectives: [OreComboboxAnchor, FrgInputGroup],
	template: `
		<input
			oreComboboxInput
			#comboboxInput="oreComboboxInput"
			oreComboboxPopoverTrigger
			[closeOnTriggerClick]="false"
			frgInputGroupInput
			[id]="inputId()"
			[placeholder]="placeholder()"
			[forceInvalid]="forceInvalid()"
			[aria-invalid]="ariaInvalidOverride()"
		/>

		<frg-input-group-addon align="inline-end">
			@if (showTrigger()) {
				<button
					oreComboboxPopoverTrigger
					frgInputGroupButton
					data-slot="input-group-button"
					[disabled]="comboboxInput.disabled()"
					size="icon-xs"
					variant="ghost"
					class="group-has-data-[slot=combobox-clear]/input-group:hidden data-pressed:bg-transparent"
				>
					<ng-icon name="lucideChevronDown" />
				</button>
			}

			@if (showClear()) {
				<button
					*oreComboboxClear
					frgInputGroupButton
					data-slot="combobox-clear"
					[disabled]="comboboxInput.disabled()"
					size="icon-xs"
					variant="ghost"
				>
					<ng-icon name="lucideX" />
				</button>
			}
		</frg-input-group-addon>

		<ng-content />
	`,
})
export class FrgComboboxInput {
	private static _id = 0;

	public readonly inputId = input<string>(`frg-combobox-input-${FrgComboboxInput._id++}`);
	public readonly placeholder = input<string>('');

	public readonly showTrigger = input<boolean, BooleanInput>(true, { transform: booleanAttribute });
	public readonly showClear = input<boolean, BooleanInput>(false, { transform: booleanAttribute });
	public readonly forceInvalid = input<boolean, BooleanInput>(false, { transform: booleanAttribute });

	/** Manual override for aria-invalid. When not set, auto-detects from the parent combobox error state. */
	public readonly ariaInvalidOverride = input<boolean | undefined, BooleanInput>(undefined, {
		transform: (v: BooleanInput) => (v === '' || v === undefined ? undefined : booleanAttribute(v)),
		alias: 'aria-invalid',
	});

	constructor() {
		classes(() => 'w-auto');
	}
}
