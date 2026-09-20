import { ChangeDetectionStrategy, Component } from '@angular/core';
import { DocsPage } from '../../shared/docs';
import { TOKEN_DOC } from './token.api';

/**
 * Routed page for Token. Nothing is implemented yet, so `<docs-page>` renders its
 * scaffold notice; add `token-*.example.ts` files beside this one and project them here
 * as the element comes together.
 */
@Component({
	selector: 'app-token-preview',
	changeDetection: ChangeDetectionStrategy.OnPush,
	imports: [DocsPage],
	template: `
		<docs-page [doc]="doc" />
	`,
})
export class TokenPreview {
	protected readonly doc = TOKEN_DOC;
}
