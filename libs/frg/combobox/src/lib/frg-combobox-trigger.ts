import { BooleanInput } from '@angular/cdk/coercion';
import { booleanAttribute, ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { lucideChevronDown } from '@ng-icons/lucide';
import { OreComboboxAnchor, OreComboboxPopoverTrigger, OreComboboxTrigger } from '@forge-ui/ore/combobox';
import { OreFieldControlDescribedBy } from '@forge-ui/ore/field';
import { ButtonVariants, FrgButton } from '@forge-ui/frg/button';
import { frg } from '@forge-ui/frg/utils';
import type { ClassValue } from 'clsx';

@Component({
	selector: 'frg-combobox-trigger',
	imports: [
		NgIcon,
		FrgButton,
		OreComboboxAnchor,
		OreComboboxTrigger,
		OreComboboxPopoverTrigger,
		OreFieldControlDescribedBy,
	],
	providers: [provideIcons({ lucideChevronDown })],
	changeDetection: ChangeDetectionStrategy.OnPush,
	template: `
		<button
			oreComboboxTrigger
			oreComboboxAnchor
			oreComboboxPopoverTrigger
			oreFieldControlDescribedBy
			frgBtn
			data-slot="combobox-trigger"
			[id]="buttonId()"
			[class]="_computedClass()"
			[variant]="variant()"
			[forceInvalid]="forceInvalid()"
		>
			<ng-content />
			<ng-icon name="lucideChevronDown" class="forge-combobox-trigger-icon" />
		</button>
	`,
})
export class FrgComboboxTrigger {
	private static _id = 0;

	public readonly userClass = input<ClassValue>('', {
		alias: 'class',
	});
	protected readonly _computedClass = computed(() => frg('forge-combobox-trigger', this.userClass()));

	public readonly buttonId = input<string>(`frg-combobox-trigger-${FrgComboboxTrigger._id++}`);

	public readonly variant = input<ButtonVariants['variant']>('outline');

	public readonly forceInvalid = input<boolean, BooleanInput>(false, { transform: booleanAttribute });
}
