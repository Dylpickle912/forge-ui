import { ChangeDetectionStrategy, Component } from '@angular/core';
import { HlmField, HlmFieldDescription, HlmInput, HlmLabel } from '@forge-ui';
import { DocsPreview } from '../../shared/docs';

/** Label, control and helper text in the default vertical rhythm. */
@Component({
	selector: 'app-field-basic-example',
	changeDetection: ChangeDetectionStrategy.OnPush,
	imports: [HlmField, HlmFieldDescription, HlmInput, HlmLabel, DocsPreview],
	template: `
		<docs-preview>
			<hlm-field class="w-full max-w-[24rem]">
				<label hlmLabel for="field-slug">Workspace slug</label>
				<input hlmInput id="field-slug" value="forge-ui" aria-describedby="field-slug-help" />
				<p hlmFieldDescription id="field-slug-help">Lowercase letters and dashes only.</p>
			</hlm-field>
		</docs-preview>
	`,
})
export class FieldBasicExample {}
