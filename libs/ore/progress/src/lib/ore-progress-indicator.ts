/* eslint-disable @angular-eslint/directive-selector */
import { Directive } from '@angular/core';
import { injectOreProgress } from './ore-progress.token';

@Directive({
	selector: 'ore-progress-indicator',
	host: {
		'[attr.data-state]': '_progress.state()',
		'[attr.data-value]': '_progress.value()',
		'[attr.data-max]': '_progress.max()',
	},
})
export class OreProgressIndicator {
	protected readonly _progress = injectOreProgress();
}
