import { Component } from '@angular/core';
import { BrnTooltip } from '../../../brain';

@Component({
	selector: 'hlm-tooltip',
	host: {
		'[style]': '{ display: "contents" }',
	},
	hostDirectives: [BrnTooltip],
	template: '<ng-content />',
})
export class HlmTooltip {

}
