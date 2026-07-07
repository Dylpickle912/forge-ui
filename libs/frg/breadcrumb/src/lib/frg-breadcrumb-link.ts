import { Directive, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { classes } from '@forge-ui/frg/utils';

@Directive({
	selector: '[frgBreadcrumbLink]',
	hostDirectives: [
		{
			directive: RouterLink,
			inputs: [
				'target',
				'queryParams',
				'fragment',
				'queryParamsHandling',
				'state',
				'info',
				'relativeTo',
				'preserveFragment',
				'skipLocationChange',
				'replaceUrl',
				'routerLink: link',
			],
		},
	],
	host: {
		'data-slot': 'breadcrumb-link',
	},
})
export class FrgBreadcrumbLink {
	/** The link to navigate to the page. */
	public readonly link = input<RouterLink['routerLink']>();

	constructor() {
		classes(() => 'forge-breadcrumb-link');
	}
}
