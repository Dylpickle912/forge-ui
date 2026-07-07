import { Directive } from '@angular/core';
import { OreFieldControlDescribedBy } from '@forge-ui/ore/field';
import { OreInput } from '@forge-ui/ore/input';
import { classes } from '@forge-ui/frg/utils';

@Directive({
	selector: '[frgInput]',
	hostDirectives: [{ directive: OreInput, inputs: ['id', 'forceInvalid'] }, OreFieldControlDescribedBy],
	host: { 'data-slot': 'input' },
})
export class FrgInput {
	constructor() {
		classes(
			() =>
				'forge-input file:text-foreground placeholder:text-muted-foreground w-full min-w-0 outline-none file:inline-flex file:border-0 file:bg-transparent disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50',
		);
	}
}
