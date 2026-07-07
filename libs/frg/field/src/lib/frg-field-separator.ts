import { ChangeDetectionStrategy, Component } from '@angular/core';
import { FrgSeparator } from '@forge-ui/frg/separator';
import { classes } from '@forge-ui/frg/utils';

@Component({
	selector: 'frg-field-separator',
	imports: [FrgSeparator],
	changeDetection: ChangeDetectionStrategy.OnPush,
	host: { 'data-slot': 'field-separator' },
	template: `
		<frg-separator class="absolute inset-0 top-1/2" />
		<span
			data-slot="field-separator-content"
			class="forge-field-separator-content bg-background relative mx-auto block w-fit"
		>
			<ng-content />
		</span>
	`,
})
export class FrgFieldSeparator {
	constructor() {
		classes(() => 'forge-field-separator relative');
	}
}
