import { Directive } from '@angular/core';
import { OreProgress } from '@forge-ui/ore/progress';
import { classes } from '@forge-ui/frg/utils';

@Directive({
	selector: 'frg-progress,[frgProgress]',
	hostDirectives: [{ directive: OreProgress, inputs: ['value', 'max', 'getValueLabel'] }],
	host: { 'data-slot': 'progress' },
})
export class FrgProgress {
	constructor() {
		classes(() => 'forge-progress relative inline-flex w-full overflow-hidden');
	}
}
