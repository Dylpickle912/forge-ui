import { Directive } from '@angular/core';
import { OrePopoverContent } from '@forge-ui/ore/popover';

@Directive({
	selector: '[frgComboboxPortal]',
	hostDirectives: [{ directive: OrePopoverContent, inputs: ['context', 'class'] }],
})
export class FrgComboboxPortal {}
