import { Directive } from '@angular/core';
import { OreColorPicker } from '@forge-ui/ore/color-picker';
import { OrePopover, provideOrePopoverConfig, provideOrePopoverDefaultOptions } from '@forge-ui/ore/popover';
import { classes } from '@forge-ui/frg/utils';

@Directive({
	selector: '[frgColorPicker],frg-color-picker',
	providers: [
		provideOrePopoverConfig({ align: 'start', sideOffset: 6 }),
		provideOrePopoverDefaultOptions({ role: 'dialog' }),
	],
	hostDirectives: [
		{
			directive: OreColorPicker,
			inputs: ['disabled', 'value'],
			outputs: ['valueChange'],
		},
		{
			directive: OrePopover,
			inputs: ['align', 'closeOnOutsidePointerEvents', 'sideOffset', 'state', 'offsetX'],
			outputs: ['stateChanged', 'closed'],
		},
	],
	host: { 'data-slot': 'color-picker' },
})
export class FrgColorPicker {
	constructor() {
		classes(() => 'inline-block');
	}
}
