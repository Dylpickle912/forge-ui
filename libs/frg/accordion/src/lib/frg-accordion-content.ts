import { ChangeDetectionStrategy, Component } from '@angular/core';
import { OreAccordionContent } from '@forge-ui/ore/accordion';
import { classes } from '@forge-ui/frg/utils';

@Component({
	selector: 'frg-accordion-content',
	changeDetection: ChangeDetectionStrategy.OnPush,
	hostDirectives: [{ directive: OreAccordionContent, inputs: ['style'] }],
	host: {
		'data-slot': 'accordion-content',
	},
	template: `
		<div
			class="forge-accordion-content-inner [&_a]:hover:text-foreground [&_a]:underline [&_a]:underline-offset-3 [&_p:not(:last-child)]:mb-4"
		>
			<ng-content />
		</div>
	`,
})
export class FrgAccordionContent {
	constructor() {
		classes(
			() =>
				'forge-accordion-content transition-all data-[state=closed]:h-0 data-[state=open]:h-(--ore-accordion-content-height)',
		);
	}
}
