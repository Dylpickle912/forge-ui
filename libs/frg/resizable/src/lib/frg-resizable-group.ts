import { Directive } from '@angular/core';
import { OreResizableGroup } from '@forge-ui/ore/resizable';
import { classes } from '@forge-ui/frg/utils';

@Directive({
	selector: '[frgResizableGroup],frg-resizable-group',
	hostDirectives: [
		{
			directive: OreResizableGroup,
			inputs: ['direction', 'layout'],
			outputs: ['dragEnd', 'dragStart', 'layoutChange'],
		},
	],
	host: {
		'data-slot': 'resizable-group',
	},
})
export class FrgResizableGroup {
	constructor() {
		classes(() => 'group flex h-full w-full data-[panel-group-direction=vertical]:flex-col');
	}
}
