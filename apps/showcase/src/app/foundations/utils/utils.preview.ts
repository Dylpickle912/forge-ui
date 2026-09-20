import { ChangeDetectionStrategy, Component } from '@angular/core';
import { DocsPage, DocsSection } from '../../shared/docs';
import { UTILS_DOC } from './utils.api';
import { UtilsHlmExample } from './utils-hlm.example';
import { UtilsFocusExample } from './utils-focus.example';

/** Routed page for Utils: the examples here, then everything from `utils.api.ts`. */
@Component({
	selector: 'app-utils-preview',
	changeDetection: ChangeDetectionStrategy.OnPush,
	imports: [DocsPage, DocsSection, UtilsHlmExample, UtilsFocusExample],
	template: `
		<docs-page [doc]="doc">
			<app-utils-hlm-example />

			<docs-section heading="why FOCUS_OUTLINE exists">
				<app-utils-focus-example />
			</docs-section>
		</docs-page>
	`,
})
export class UtilsPreview {
	protected readonly doc = UTILS_DOC;
}
