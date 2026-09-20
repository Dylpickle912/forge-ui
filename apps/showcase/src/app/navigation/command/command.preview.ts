import { ChangeDetectionStrategy, Component } from '@angular/core';
import { DocsPage } from '../../shared/docs';
import { COMMAND_DOC } from './command.api';

/**
 * Routed page for Command. Nothing is implemented yet, so `<docs-page>` renders its
 * scaffold notice; add `command-*.example.ts` files beside this one and project them here
 * as the element comes together.
 */
@Component({
	selector: 'app-command-preview',
	changeDetection: ChangeDetectionStrategy.OnPush,
	imports: [DocsPage],
	template: `
		<docs-page [doc]="doc" />
	`,
})
export class CommandPreview {
	protected readonly doc = COMMAND_DOC;
}
