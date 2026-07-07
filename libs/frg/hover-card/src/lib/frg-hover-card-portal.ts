import { Directive } from '@angular/core';
import { OreHoverCardContent } from '@forge-ui/ore/hover-card';

@Directive({
	selector: '[frgHoverCardPortal],frg-hover-card-portal',
	hostDirectives: [OreHoverCardContent],
})
export class FrgHoverCardPortal {}
