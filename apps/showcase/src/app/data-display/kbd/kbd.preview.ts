import { ChangeDetectionStrategy, Component } from '@angular/core';
import { DocsPage } from '../../shared/docs';
import { KBD_DOC } from './kbd.api';

/**
 * Routed page for KBD. Nothing is implemented yet, so `<docs-page>` renders its
 * scaffold notice; add `kbd-*.example.ts` files beside this one and project them here
 * as the element comes together.
 */
@Component({
	selector: 'app-kbd-preview',
	changeDetection: ChangeDetectionStrategy.OnPush,
	imports: [DocsPage],
	template: `
		<docs-page [doc]="doc" />
	`,
})
export class KbdPreview {
	protected readonly doc = KBD_DOC;
}
