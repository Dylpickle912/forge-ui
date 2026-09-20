import { ChangeDetectionStrategy, Component } from '@angular/core';
import { DocsPage, DocsSection } from '../../shared/docs';
import { LABEL_DOC } from './label.api';
import { LabelBasicExample } from './label-basic.example';
import { LabelVariantsExample } from './label-variants.example';
import { LabelDisabledExample } from './label-disabled.example';

/** Routed page for Label: the examples in this directory, then everything from `label.api.ts`. */
@Component({
	selector: 'app-label-preview',
	changeDetection: ChangeDetectionStrategy.OnPush,
	imports: [DocsPage, DocsSection, LabelBasicExample, LabelVariantsExample, LabelDisabledExample],
	template: `
		<docs-page [doc]="doc">
			<app-label-basic-example />

			<docs-section heading="color & size">
				<app-label-variants-example />
			</docs-section>

			<docs-section heading="disabled">
				<app-label-disabled-example />
			</docs-section>
		</docs-page>
	`,
})
export class LabelPreview {
	protected readonly doc = LABEL_DOC;
}
