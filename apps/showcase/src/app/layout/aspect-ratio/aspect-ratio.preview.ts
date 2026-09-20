import { ChangeDetectionStrategy, Component } from '@angular/core';
import { DocsPage } from '../../shared/docs';
import { ASPECT_RATIO_DOC } from './aspect-ratio.api';
import { AspectRatioBasicExample } from './aspect-ratio-basic.example';

/** Routed page for Aspect Ratio: the example here, then everything from `aspect-ratio.api.ts`. */
@Component({
	selector: 'app-aspect-ratio-preview',
	changeDetection: ChangeDetectionStrategy.OnPush,
	imports: [DocsPage, AspectRatioBasicExample],
	template: `
		<docs-page [doc]="doc">
			<app-aspect-ratio-basic-example />
		</docs-page>
	`,
})
export class AspectRatioPreview {
	protected readonly doc = ASPECT_RATIO_DOC;
}
