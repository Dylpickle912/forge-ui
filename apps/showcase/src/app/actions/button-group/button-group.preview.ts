import { ChangeDetectionStrategy, Component } from '@angular/core';
import { DocsPage, DocsSection } from '../../shared/docs';
import { BUTTON_GROUP_DOC } from './button-group.api';
import { ButtonGroupBasicExample } from './button-group-basic.example';
import { ButtonGroupVariantsExample } from './button-group-variants.example';

/** Routed page for Button Group: the examples here, then everything from `button-group.api.ts`. */
@Component({
	selector: 'app-button-group-preview',
	changeDetection: ChangeDetectionStrategy.OnPush,
	imports: [DocsPage, DocsSection, ButtonGroupBasicExample, ButtonGroupVariantsExample],
	template: `
		<docs-page [doc]="doc">
			<app-button-group-basic-example />

			<docs-section heading="appearance, orientation & size">
				<app-button-group-variants-example />
			</docs-section>
		</docs-page>
	`,
})
export class ButtonGroupPreview {
	protected readonly doc = BUTTON_GROUP_DOC;
}
