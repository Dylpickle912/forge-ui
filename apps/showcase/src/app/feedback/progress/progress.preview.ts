import { ChangeDetectionStrategy, Component } from '@angular/core';
import { DocsPage } from '../../shared/docs';
import { PROGRESS_DOC } from './progress.api';

/**
 * Routed page for Progress. Nothing is implemented yet, so `<docs-page>` renders its
 * scaffold notice; add `progress-*.example.ts` files beside this one and project them here
 * as the element comes together.
 */
@Component({
	selector: 'app-progress-preview',
	changeDetection: ChangeDetectionStrategy.OnPush,
	imports: [DocsPage],
	template: `
		<docs-page [doc]="doc" />
	`,
})
export class ProgressPreview {
	protected readonly doc = PROGRESS_DOC;
}
