import { ChangeDetectionStrategy, Component } from '@angular/core';
import { HlmButton, HlmButtonGroup } from '@forge-ui';
import { DocsPreview } from '../../shared/docs';

/** Three related actions welded into one control. Tab through them — each is its own stop. */
@Component({
	selector: 'app-button-group-basic-example',
	changeDetection: ChangeDetectionStrategy.OnPush,
	imports: [HlmButtonGroup, HlmButton, DocsPreview],
	template: `
		<docs-preview>
			<div hlmButtonGroup id="bg-joined" role="group" aria-label="Record actions">
				<button hlmButton appearance="outline" id="bg-edit">Edit</button>
				<button hlmButton appearance="outline" id="bg-duplicate">Duplicate</button>
				<button hlmButton appearance="outline" id="bg-archive">Archive</button>
			</div>
		</docs-preview>
	`,
})
export class ButtonGroupBasicExample {}
