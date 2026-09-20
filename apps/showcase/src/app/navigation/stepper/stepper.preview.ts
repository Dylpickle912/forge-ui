import { ChangeDetectionStrategy, Component } from '@angular/core';
import { DocsPage } from '../../shared/docs';
import { STEPPER_DOC } from './stepper.api';

/**
 * Routed page for Stepper. Nothing is implemented yet, so `<docs-page>` renders its
 * scaffold notice; add `stepper-*.example.ts` files beside this one and project them here
 * as the element comes together.
 */
@Component({
	selector: 'app-stepper-preview',
	changeDetection: ChangeDetectionStrategy.OnPush,
	imports: [DocsPage],
	template: `
		<docs-page [doc]="doc" />
	`,
})
export class StepperPreview {
	protected readonly doc = STEPPER_DOC;
}
