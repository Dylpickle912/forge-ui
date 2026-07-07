import { Directive, input } from '@angular/core';
import { OreField } from '@forge-ui/ore/field';
import { classes } from '@forge-ui/frg/utils';
import { cva, VariantProps } from 'class-variance-authority';

const fieldVariants = cva('forge-field group/field flex w-full', {
	variants: {
		orientation: {
			vertical: 'forge-field-orientation-vertical flex-col *:w-full [&>.sr-only]:w-auto',
			horizontal: [
				'forge-field-orientation-horizontal flex-row items-center',
				'*:data-[slot=field-label]:flex-auto',
				'has-[>[data-slot=field-content]]:items-start has-[>[data-slot=field-content]]:[&>[role=checkbox],[role=radio]]:mt-px',
			],
			responsive: [
				'forge-field-orientation-responsive flex-col *:w-full @md/field-group:flex-row @md/field-group:items-center @md/field-group:*:w-auto [&>.sr-only]:w-auto',
				'@md/field-group:*:data-[slot=field-label]:flex-auto',
				'@md/field-group:has-[>[data-slot=field-content]]:items-start @md/field-group:has-[>[data-slot=field-content]]:[&>[role=checkbox],[role=radio]]:mt-px',
			],
		},
	},
	defaultVariants: {
		orientation: 'vertical',
	},
});

export type FieldVariants = VariantProps<typeof fieldVariants>;

@Directive({
	selector: '[frgField],frg-field',
	hostDirectives: [{ directive: OreField, inputs: ['data-invalid', 'forceInvalid'] }],
	host: {
		role: 'group',
		'data-slot': 'field',
		'[attr.data-orientation]': 'orientation()',
	},
})
export class FrgField {
	public readonly orientation = input<FieldVariants['orientation']>('vertical');

	constructor() {
		classes(() => fieldVariants({ orientation: this.orientation() }));
	}
}
