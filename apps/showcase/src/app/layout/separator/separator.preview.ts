import { ChangeDetectionStrategy, Component } from '@angular/core';
import { DocsPage } from '../../shared/docs';
import { SEPARATOR_DOC } from './separator.api';
import { SeparatorBasicExample } from './separator-basic.example';

/** Routed page for Separator: the example here, then everything from `separator.api.ts`. */
@Component({
	selector: 'app-separator-preview',
	changeDetection: ChangeDetectionStrategy.OnPush,
	imports: [DocsPage, SeparatorBasicExample],
	template: `
		<docs-page [doc]="doc">
			<app-separator-basic-example />
		</docs-page>
	`,
})
export class SeparatorPreview {
	protected readonly doc = SEPARATOR_DOC;
}
