import { ChangeDetectionStrategy, Component } from '@angular/core';
import { DocsPage, DocsSection } from '../../shared/docs';
import { SHEET_DOC } from './sheet.api';
import { SheetBasicExample } from './sheet-basic.example';
import { SheetSidesExample } from './sheet-sides.example';

/** Routed page for Sheet: the examples in this directory, then everything from `sheet.api.ts`. */
@Component({
	selector: 'app-sheet-preview',
	changeDetection: ChangeDetectionStrategy.OnPush,
	imports: [DocsPage, DocsSection, SheetBasicExample, SheetSidesExample],
	template: `
		<docs-page [doc]="doc">
			<app-sheet-basic-example />

			<docs-section heading="sides">
				<app-sheet-sides-example />
			</docs-section>
		</docs-page>
	`,
})
export class SheetPreview {
	protected readonly doc = SHEET_DOC;
}
