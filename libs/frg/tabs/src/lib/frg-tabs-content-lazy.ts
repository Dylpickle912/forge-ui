import { Directive } from '@angular/core';
import { OreTabsContentLazy } from '@forge-ui/ore/tabs';

@Directive({
	selector: 'ng-template[frgTabsContentLazy]',
	hostDirectives: [OreTabsContentLazy],
})
export class FrgTabsContentLazy {}
