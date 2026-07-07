import { type NumberInput, coerceNumberProperty } from '@angular/cdk/coercion';
import { Directive, input } from '@angular/core';
import { classes } from '@forge-ui/frg/utils';

const parseDividedString = (value: NumberInput): NumberInput => {
	if (typeof value !== 'string' || !value.includes('/')) return value;
	return value
		.split('/')
		.map((v) => Number.parseInt(v, 10))
		.reduce((a, b) => a / b);
};

@Directive({
	selector: '[frgAspectRatio]',
	host: {
		'data-slot': 'aspect-ratio',
		'[style.--ratio]': 'ratio()',
	},
})
export class FrgAspectRatio {
	/**
	 * Aspect ratio of the element, defined as width / height.
	 */
	public readonly ratio = input<number, NumberInput>(1, {
		alias: 'frgAspectRatio',
		transform: (value: NumberInput) => {
			const coerced = coerceNumberProperty(parseDividedString(value));
			return coerced <= 0 ? 1 : coerced;
		},
	});

	constructor() {
		classes(() => 'relative aspect-(--ratio)');
	}
}
