import { ChangeDetectionStrategy, Component } from '@angular/core';
import { DocsPage, DocsSection } from '../../shared/docs';
import { TOGGLE_GROUP_DOC } from './toggle-group.api';
import { ToggleGroupSingleExample } from './toggle-group-single.example';
import { ToggleGroupMultipleExample } from './toggle-group-multiple.example';

/** Routed page for Toggle Group: the examples here, then everything from `toggle-group.api.ts`. */
@Component({
	selector: 'app-toggle-group-preview',
	changeDetection: ChangeDetectionStrategy.OnPush,
	imports: [DocsPage, DocsSection, ToggleGroupSingleExample, ToggleGroupMultipleExample],
	template: `
		<docs-page [doc]="doc">
			<app-toggle-group-single-example />

			<docs-section heading="multiple">
				<app-toggle-group-multiple-example />
			</docs-section>
		</docs-page>
	`,
})
export class ToggleGroupPreview {
	protected readonly doc = TOGGLE_GROUP_DOC;
}
