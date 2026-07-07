import { Directive } from '@angular/core';
import { OreFieldControlDescribedBy } from '@forge-ui/ore/field';
import { OreTextarea } from '@forge-ui/ore/textarea';
import { classes } from '@forge-ui/frg/utils';

@Directive({
	selector: '[frgTextarea]',
	hostDirectives: [{ directive: OreTextarea, inputs: ['id', 'forceInvalid'] }, OreFieldControlDescribedBy],
	host: { 'data-slot': 'textarea' },
})
export class FrgTextarea {
	constructor() {
		classes(
			() =>
				'forge-textarea placeholder:text-muted-foreground flex field-sizing-content min-h-16 w-full outline-none disabled:cursor-not-allowed disabled:opacity-50',
		);
	}
}
