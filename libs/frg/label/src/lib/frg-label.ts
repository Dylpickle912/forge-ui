import { Directive } from '@angular/core';
import { OreLabel } from '@forge-ui/ore/label';
import { classes } from '@forge-ui/frg/utils';

@Directive({
	selector: '[frgLabel]',
	hostDirectives: [{ directive: OreLabel, inputs: ['id', 'for'] }],
	host: { 'data-slot': 'label' },
})
export class FrgLabel {
	constructor() {
		classes(
			() =>
				'forge-label flex items-center select-none group-data-[disabled=true]:pointer-events-none peer-disabled:cursor-not-allowed',
		);
	}
}
