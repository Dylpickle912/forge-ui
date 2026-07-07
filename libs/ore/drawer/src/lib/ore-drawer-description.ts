import { Directive } from '@angular/core';
import { OreDialogDescription } from '@forge-ui/ore/dialog';

@Directive({
	selector: '[oreDrawerDescription]',
	hostDirectives: [OreDialogDescription],
})
export class OreDrawerDescription {}
