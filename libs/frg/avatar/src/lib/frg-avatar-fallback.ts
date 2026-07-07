import { Directive } from '@angular/core';
import { OreAvatarFallback } from '@forge-ui/ore/avatar';
import { classes } from '@forge-ui/frg/utils';

@Directive({
	selector: '[frgAvatarFallback]',
	exportAs: 'frgAvatarFallback',
	hostDirectives: [OreAvatarFallback],
	host: {
		'data-slot': 'avatar-fallback',
	},
})
export class FrgAvatarFallback {
	constructor() {
		classes(
			() =>
				'forge-avatar-fallback flex size-full items-center justify-center text-sm group-data-[size=sm]/avatar:text-xs',
		);
	}
}
