import { booleanAttribute, Component, input } from '@angular/core';
import { BooleanInput } from '@angular/cdk/coercion';
import { HlmSpinner } from '../../../spinner';

@Component({
	selector: 'hlm-text-with-spinner',
	imports: [
		HlmSpinner
	],
	template: `
		@if (showSpinner()) {
			<hlm-spinner />
		}
		<ng-content />
	`,
	host: {
		class: 'flex w-full items-center gap-2'
	}
})
export class HlmTextWithSpinner {
	public readonly showSpinner = input<boolean, BooleanInput>(false, {
		transform: booleanAttribute,
	});
}
