import { ChangeDetectionStrategy, Component } from '@angular/core';
import { DocsPage } from '../../shared/docs';
import { TYPOGRAPHY_DOC } from './typography.api';
import { TypographyScaleExample } from './typography-scale.example';

/** Routed page for Typography: the example here, then everything from `typography.api.ts`. */
@Component({
	selector: 'app-typography-preview',
	changeDetection: ChangeDetectionStrategy.OnPush,
	imports: [DocsPage, TypographyScaleExample],
	template: `
		<docs-page [doc]="doc">
			<app-typography-scale-example />
		</docs-page>
	`,
})
export class TypographyPreview {
	protected readonly doc = TYPOGRAPHY_DOC;
}
