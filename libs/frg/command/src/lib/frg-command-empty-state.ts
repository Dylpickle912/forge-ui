import { Directive } from '@angular/core';
import { OreCommandEmpty } from '@forge-ui/ore/command';

@Directive({
	selector: '[frgCommandEmptyState]',
	hostDirectives: [OreCommandEmpty],
})
export class FrgCommandEmptyState {}
