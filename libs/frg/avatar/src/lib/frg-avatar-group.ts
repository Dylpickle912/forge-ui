import { Directive } from '@angular/core';
import { classes } from '@forge-ui/frg/utils';

@Directive({
	selector: '[frgAvatarGroup],frg-avatar-group',
	host: {
		'data-slot': 'avatar-group',
	},
})
export class FrgAvatarGroup {
	constructor() {
		classes(
			() => '*:data-[slot=avatar]:ring-background group/avatar-group flex -space-x-2 *:data-[slot=avatar]:ring-2',
		);
	}
}
