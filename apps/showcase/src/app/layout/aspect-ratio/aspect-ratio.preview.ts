import { ChangeDetectionStrategy, Component } from '@angular/core';
import { DocsPage } from '../../shared/docs';
import { ASPECT_RATIO_DOC } from './aspect-ratio.api';

/**
 * Routed page for Aspect Ratio. Nothing is implemented yet, so `<docs-page>` renders its
 * scaffold notice; add `aspect-ratio-*.example.ts` files beside this one and project them here
 * as the element comes together.
 */
@Component({
	selector: 'app-aspect-ratio-preview',
	changeDetection: ChangeDetectionStrategy.OnPush,
	imports: [DocsPage],
	template: `
		<docs-page [doc]="doc" />
	`,
})
export class AspectRatioPreview {
	protected readonly doc = ASPECT_RATIO_DOC;
}
