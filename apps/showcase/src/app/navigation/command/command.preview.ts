import { ChangeDetectionStrategy, Component } from '@angular/core';
import { DocsPage } from '../../shared/docs';
import { COMMAND_DOC } from './command.api';
import { CommandBasicExample } from './command-basic.example';

/** Routed page for Command: the example here, then everything from `command.api.ts`. */
@Component({
	selector: 'app-command-preview',
	changeDetection: ChangeDetectionStrategy.OnPush,
	imports: [DocsPage, CommandBasicExample],
	template: `
		<docs-page [doc]="doc">
			<app-command-basic-example />
		</docs-page>
	`,
})
export class CommandPreview {
	protected readonly doc = COMMAND_DOC;
}
