import { Component } from '@angular/core';
import { CorTooltip } from '../../../core';

@Component({
	selector: 'hlm-tooltip',
	host: {
		'[style]': '{ display: "contents" }',
	},
	hostDirectives: [CorTooltip],
	template: '<ng-content />',
})
export class HlmTooltip {

}
