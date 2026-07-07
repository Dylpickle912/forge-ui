import { Directive } from '@angular/core';
import { classes } from '@forge-ui/frg/utils';

@Directive({
	selector: 'option[frgNativeSelectOption]',
	host: { 'data-slot': 'native-select-option' },
})
export class FrgNativeSelectOption {
	constructor() {
		classes(() => 'bg-[Canvas] text-[CanvasText]');
	}
}
