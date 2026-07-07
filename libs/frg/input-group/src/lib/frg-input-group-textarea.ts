import { Directive } from '@angular/core';
import { FrgTextarea } from '@forge-ui/frg/textarea';
import { classes } from '@forge-ui/frg/utils';

@Directive({
	selector: 'textarea[frgInputGroupTextarea]',
	hostDirectives: [FrgTextarea],
	host: { 'data-slot': 'input-group-control' },
})
export class FrgInputGroupTextarea {
	constructor() {
		classes(() => 'forge-input-group-textarea flex-1 resize-none');
	}
}
