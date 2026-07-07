import { Directive } from '@angular/core';
import { OreDialogClose } from '@forge-ui/ore/dialog';

@Directive({
	selector: 'button[oreSheetClose]',
})
export class OreSheetClose extends OreDialogClose {}
