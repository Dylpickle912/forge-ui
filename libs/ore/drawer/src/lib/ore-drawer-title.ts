import { Directive } from '@angular/core';
import { OreDialogTitle } from '@forge-ui/ore/dialog';

@Directive({
	selector: '[oreDrawerTitle]',
	hostDirectives: [OreDialogTitle],
})
export class OreDrawerTitle {}
