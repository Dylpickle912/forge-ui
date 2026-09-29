import { ChangeDetectionStrategy, Component } from '@angular/core';
import { HlmButton, HlmButtonGroup, HlmIcon, HlmInput } from '@forge-ui';
import { DocsPreview } from '../../shared/docs';

/** Three related actions welded into one control. Tab through them — each is its own stop. */
@Component({
	selector: 'app-button-group-basic-example',
	changeDetection: ChangeDetectionStrategy.OnPush,
	imports: [HlmButtonGroup, HlmButton, DocsPreview, HlmIcon, HlmInput],
	template: `
		<docs-preview>
			<div hlmButtonGroup id="bg-joined" role="group" aria-label="Record actions">
				<button hlmButton appearance="outline" id="bg-edit">Edit</button>
				<button hlmButton appearance="outline" id="bg-duplicate">Duplicate</button>
				<button hlmButton appearance="outline" id="bg-archive">Archive</button>
			</div>

			<div hlmButtonGroup>
				<button hlmButton appearance="outline" size="icon">
					<hlm-icon name="x-mark" />
				</button>
				<input hlmInput />
			</div>
		</docs-preview>
	`,
})
export class ButtonGroupBasicExample {}
