import { Directive } from '@angular/core';
import { OrePopoverContent } from '@forge-ui/ore/popover';

/** Marks the `ng-template` that holds the picker panel, portaling it into the popover overlay. */
@Directive({
	selector: '[frgColorPickerPortal]',
	hostDirectives: [{ directive: OrePopoverContent, inputs: ['context', 'class'] }],
})
export class FrgColorPickerPortal {}
