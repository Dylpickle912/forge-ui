import { Directive } from '@angular/core';
import { OreNavigationMenuContent } from '@forge-ui/ore/navigation-menu';

@Directive({
	selector: '[frgNavigationMenuPortal]',
	hostDirectives: [OreNavigationMenuContent],
})
export class FrgNavigationMenuPortal {}
