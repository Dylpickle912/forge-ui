import { Directive, input } from '@angular/core';

@Directive({
	selector: '[frgBreadcrumb]',
	host: {
		'data-slot': 'breadcrumb',
		role: 'navigation',
		'[attr.aria-label]': 'ariaLabel()',
	},
})
export class FrgBreadcrumb {
	public readonly ariaLabel = input<string>('breadcrumb', { alias: 'aria-label' });
}
