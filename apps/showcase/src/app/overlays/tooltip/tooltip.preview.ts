import { ChangeDetectionStrategy, Component } from '@angular/core';
import { DocsPage, DocsSection } from '../../shared/docs';
import { TOOLTIP_DOC } from './tooltip.api';
import { TooltipBasicExample } from './tooltip-basic.example';
import { TooltipPositionExample } from './tooltip-position.example';
import { TooltipRichExample } from './tooltip-rich.example';

/** Routed page for Tooltip: the examples in this directory, then everything from `tooltip.api.ts`. */
@Component({
	selector: 'app-tooltip-preview',
	changeDetection: ChangeDetectionStrategy.OnPush,
	imports: [DocsPage, DocsSection, TooltipBasicExample, TooltipPositionExample, TooltipRichExample],
	template: `
		<docs-page [doc]="doc">
			<app-tooltip-basic-example />

			<docs-section heading="position">
				<app-tooltip-position-example />
			</docs-section>

			<docs-section heading="rich content">
				<app-tooltip-rich-example />
			</docs-section>
		</docs-page>
	`,
})
export class TooltipPreview {
	protected readonly doc = TOOLTIP_DOC;
}
