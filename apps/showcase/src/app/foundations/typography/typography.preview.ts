import { ChangeDetectionStrategy, Component } from '@angular/core';
import { DocsPage } from '../../shared/docs';
import { TYPOGRAPHY_DOC } from './typography.api';

/**
 * Routed page for Typography. Nothing is implemented yet, so `<docs-page>` renders its
 * scaffold notice; add `typography-*.example.ts` files beside this one and project them here
 * as the element comes together.
 */
@Component({
	selector: 'app-typography-preview',
	changeDetection: ChangeDetectionStrategy.OnPush,
	imports: [DocsPage],
	template: `
		<docs-page [doc]="doc" />
	`,
})
export class TypographyPreview {
	protected readonly doc = TYPOGRAPHY_DOC;
}
