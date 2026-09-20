import { ChangeDetectionStrategy, Component } from '@angular/core';
import { DocsPage, DocsSection } from '../../shared/docs';
import { SWITCH_DOC } from './switch.api';
import { SwitchBasicExample } from './switch-basic.example';
import { SwitchStatesExample } from './switch-states.example';

/** Routed page for Switch: the examples here, then everything from `switch.api.ts`. */
@Component({
	selector: 'app-switch-preview',
	changeDetection: ChangeDetectionStrategy.OnPush,
	imports: [DocsPage, DocsSection, SwitchBasicExample, SwitchStatesExample],
	template: `
		<docs-page [doc]="doc">
			<app-switch-basic-example />

			<docs-section heading="sizes & states">
				<app-switch-states-example />
			</docs-section>
		</docs-page>
	`,
})
export class SwitchPreview {
	protected readonly doc = SWITCH_DOC;
}
