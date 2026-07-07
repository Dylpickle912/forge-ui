import { Directive } from '@angular/core';
import { OrePopoverContent } from '@forge-ui/ore/popover';

@Directive({
	selector: '[frgAutocompletePortal]',
	hostDirectives: [{ directive: OrePopoverContent, inputs: ['context', 'class'] }],
})
export class FrgAutocompletePortal {}
