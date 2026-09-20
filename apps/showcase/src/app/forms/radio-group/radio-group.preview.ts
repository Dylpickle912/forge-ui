import { ChangeDetectionStrategy, Component } from '@angular/core';
import { DocsPage, DocsSection } from '../../shared/docs';
import { RADIO_GROUP_DOC } from './radio-group.api';
import { RadioGroupBasicExample } from './radio-group-basic.example';
import { RadioGroupOrientationExample } from './radio-group-orientation.example';

/** Routed page for Radio Group: the examples here, then everything from `radio-group.api.ts`. */
@Component({
	selector: 'app-radio-group-preview',
	changeDetection: ChangeDetectionStrategy.OnPush,
	imports: [DocsPage, DocsSection, RadioGroupBasicExample, RadioGroupOrientationExample],
	template: `
		<docs-page [doc]="doc">
			<app-radio-group-basic-example />

			<docs-section heading="orientation & sizes">
				<app-radio-group-orientation-example />
			</docs-section>
		</docs-page>
	`,
})
export class RadioGroupPreview {
	protected readonly doc = RADIO_GROUP_DOC;
}
