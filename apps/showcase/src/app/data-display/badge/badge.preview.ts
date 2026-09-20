import { ChangeDetectionStrategy, Component } from '@angular/core';
import { DocsPage, DocsSection } from '../../shared/docs';
import { BADGE_DOC } from './badge.api';
import { BadgeBasicExample } from './badge-basic.example';
import { BadgeVariantsExample } from './badge-variants.example';

/** Routed page for Badge: the examples here, then everything from `badge.api.ts`. */
@Component({
	selector: 'app-badge-preview',
	changeDetection: ChangeDetectionStrategy.OnPush,
	imports: [DocsPage, DocsSection, BadgeBasicExample, BadgeVariantsExample],
	template: `
		<docs-page [doc]="doc">
			<app-badge-basic-example />

			<docs-section heading="appearance × color">
				<app-badge-variants-example />
			</docs-section>
		</docs-page>
	`,
})
export class BadgePreview {
	protected readonly doc = BADGE_DOC;
}
