import { ChangeDetectionStrategy, Component } from '@angular/core';
import { DocsPage, DocsSection } from '../../shared/docs';
import { POPOVER_DOC } from './popover.api';
import { PopoverBasicExample } from './popover-basic.example';
import { PopoverSideExample } from './popover-side.example';
import { PopoverAlignExample } from './popover-align.example';

/** Routed page for Popover: the examples in this directory, then everything from `popover.api.ts`. */
@Component({
	selector: 'app-popover-preview',
	changeDetection: ChangeDetectionStrategy.OnPush,
	imports: [DocsPage, DocsSection, PopoverBasicExample, PopoverSideExample, PopoverAlignExample],
	template: `
		<docs-page [doc]="doc">
			<app-popover-basic-example />

			<docs-section heading="side">
				<app-popover-side-example />
			</docs-section>

			<docs-section heading="align">
				<app-popover-align-example />
			</docs-section>
		</docs-page>
	`,
})
export class PopoverPreview {
	protected readonly doc = POPOVER_DOC;
}
