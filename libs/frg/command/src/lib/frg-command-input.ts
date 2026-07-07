import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { lucideSearch } from '@ng-icons/lucide';
import { OreCommandInput } from '@forge-ui/ore/command';
import { FrgInputGroupImports } from '@forge-ui/frg/input-group';
import { classes } from '@forge-ui/frg/utils';

@Component({
	selector: 'frg-command-input',
	imports: [FrgInputGroupImports, NgIcon, OreCommandInput],
	providers: [provideIcons({ lucideSearch })],
	changeDetection: ChangeDetectionStrategy.OnPush,
	host: {
		'data-slot': 'command-input-wrapper',
	},
	template: `
		<frg-input-group class="forge-command-input-group">
			<input
				oreCommandInput
				data-slot="command-input"
				class="forge-command-input outline-hidden disabled:cursor-not-allowed disabled:opacity-50"
				[id]="inputId()"
				[placeholder]="placeholder()"
			/>

			<frg-input-group-addon>
				<ng-icon name="lucideSearch" class="forge-command-input-icon" />
			</frg-input-group-addon>
		</frg-input-group>
	`,
})
export class FrgCommandInput {
	public readonly inputId = input<string | undefined>();
	public readonly placeholder = input<string>('');

	constructor() {
		classes(() => 'forge-command-input-wrapper');
	}
}
