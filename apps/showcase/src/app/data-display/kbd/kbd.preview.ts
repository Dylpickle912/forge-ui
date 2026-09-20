import { ChangeDetectionStrategy, Component } from '@angular/core';
import { DocsPage } from '../../shared/docs';
import { KBD_DOC } from './kbd.api';
import { KbdBasicExample } from './kbd-basic.example';

/** Routed page for KBD: the example here, then everything from `kbd.api.ts`. */
@Component({
	selector: 'app-kbd-preview',
	changeDetection: ChangeDetectionStrategy.OnPush,
	imports: [DocsPage, KbdBasicExample],
	template: `
		<docs-page [doc]="doc">
			<app-kbd-basic-example />
		</docs-page>
	`,
})
export class KbdPreview {
	protected readonly doc = KBD_DOC;
}
