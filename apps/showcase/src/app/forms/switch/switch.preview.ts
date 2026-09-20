import { ChangeDetectionStrategy, Component } from '@angular/core';
import { DocsPage } from '../../shared/docs';
import { SWITCH_DOC } from './switch.api';

/**
 * Routed page for Switch. Nothing is implemented yet, so `<docs-page>` renders its
 * scaffold notice; add `switch-*.example.ts` files beside this one and project them here
 * as the element comes together.
 */
@Component({
	selector: 'app-switch-preview',
	changeDetection: ChangeDetectionStrategy.OnPush,
	imports: [DocsPage],
	template: `
		<docs-page [doc]="doc" />
	`,
})
export class SwitchPreview {
	protected readonly doc = SWITCH_DOC;
}
