import { Component } from '@angular/core';
import { CorTooltip } from '../../../engine';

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
