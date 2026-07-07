import { Directive } from '@angular/core';
import { classes } from '@forge-ui/frg/utils';

@Directive({
	selector: 'optgroup[frgNativeSelectOptGroup]',
	host: { 'data-slot': 'native-select-optgroup' },
})
export class FrgNativeSelectOptGroup {
	constructor() {
		classes(() => 'bg-[Canvas] text-[CanvasText]');
	}
}
