import { Directive, inject } from '@angular/core';
import { OreAvatarImage } from '@forge-ui/ore/avatar';
import { classes } from '@forge-ui/frg/utils';

@Directive({
	selector: 'img[frgAvatarImage]',
	exportAs: 'frgAvatarImage',
	hostDirectives: [OreAvatarImage],
	host: {
		'data-slot': 'avatar-image',
	},
})
export class FrgAvatarImage {
	public readonly canShow = inject(OreAvatarImage).canShow;

	constructor() {
		classes(() => 'forge-avatar-image aspect-square size-full object-cover');
	}
}
