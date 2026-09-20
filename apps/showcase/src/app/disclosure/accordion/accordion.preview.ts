import { ChangeDetectionStrategy, Component } from '@angular/core';
import { DocsPage, DocsSection } from '../../shared/docs';
import { ACCORDION_DOC } from './accordion.api';
import { AccordionSingleExample } from './accordion-single.example';
import { AccordionMultipleExample } from './accordion-multiple.example';

/** Routed page for Accordion: the examples here, then everything from `accordion.api.ts`. */
@Component({
	selector: 'app-accordion-preview',
	changeDetection: ChangeDetectionStrategy.OnPush,
	imports: [DocsPage, DocsSection, AccordionSingleExample, AccordionMultipleExample],
	template: `
		<docs-page [doc]="doc">
			<app-accordion-single-example />

			<docs-section heading="multiple & always-open">
				<app-accordion-multiple-example />
			</docs-section>
		</docs-page>
	`,
})
export class AccordionPreview {
	protected readonly doc = ACCORDION_DOC;
}
