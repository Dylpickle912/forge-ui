import { ChangeDetectionStrategy, Component } from '@angular/core';
import { DocsPage } from '../../shared/docs';
import { TIMELINE_DOC } from './timeline.api';

/**
 * Routed page for Timeline. Nothing is implemented yet, so `<docs-page>` renders its
 * scaffold notice; add `timeline-*.example.ts` files beside this one and project them here
 * as the element comes together.
 */
@Component({
	selector: 'app-timeline-preview',
	changeDetection: ChangeDetectionStrategy.OnPush,
	imports: [DocsPage],
	template: `
		<docs-page [doc]="doc" />
	`,
})
export class TimelinePreview {
	protected readonly doc = TIMELINE_DOC;
}
