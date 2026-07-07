import { Directive } from '@angular/core';
import { OreDialogClose } from '@forge-ui/ore/dialog';

@Directive({
	selector: 'button[oreDrawerClose]',
})
export class OreDrawerClose extends OreDialogClose {}
