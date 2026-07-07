import { Directive } from '@angular/core';
import { OreDrawerContent } from '@forge-ui/ore/drawer';

@Directive({
	selector: '[frgDrawerPortal]',
	hostDirectives: [{ directive: OreDrawerContent, inputs: ['context', 'class'] }],
})
export class FrgDrawerPortal {}
