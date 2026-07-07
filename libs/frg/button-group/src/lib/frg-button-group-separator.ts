import { Directive } from '@angular/core';
import { OreSeparator, provideOreSeparatorConfig } from '@forge-ui/ore/separator';
import { classes } from '@forge-ui/frg/utils';

@Directive({
	selector: '[frgButtonGroupSeparator],frg-button-group-separator',
	providers: [provideOreSeparatorConfig({ orientation: 'vertical' })],
	hostDirectives: [{ directive: OreSeparator, inputs: ['orientation', 'decorative'] }],
	host: {
		'data-slot': 'button-group-separator',
	},
})
export class FrgButtonGroupSeparator {
	constructor() {
		classes(() => [
			'forge-button-group-separator relative self-stretch data-horizontal:mx-px data-horizontal:w-auto data-vertical:my-px data-vertical:h-auto',
			// separator classes
			'shrink-0 data-horizontal:h-px data-vertical:w-px data-vertical:self-stretch',
		]);
	}
}
