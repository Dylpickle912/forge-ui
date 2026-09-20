import { ChangeDetectionStrategy, Component } from '@angular/core';
import { DocsPage } from '../../shared/docs';
import { ACCORDION_DOC } from './accordion.api';

/**
 * Routed page for Accordion. Nothing is implemented yet, so `<docs-page>` renders its
 * scaffold notice; add `accordion-*.example.ts` files beside this one and project them here
 * as the element comes together.
 */
@Component({
	selector: 'app-accordion-preview',
	changeDetection: ChangeDetectionStrategy.OnPush,
	imports: [DocsPage],
	template: `
		<docs-page [doc]="doc" />
	`,
})
export class AccordionPreview {
	protected readonly doc = ACCORDION_DOC;
}
