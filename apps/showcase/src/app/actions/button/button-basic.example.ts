import { ChangeDetectionStrategy, Component } from '@angular/core';
import { HlmButton } from '@forge-ui';
import { DocsPreview } from '../../shared/docs';

/** Hero example: the four appearances plus the disabled state. */
@Component({
	selector: 'app-button-basic-example',
	changeDetection: ChangeDetectionStrategy.OnPush,
	imports: [HlmButton, DocsPreview],
	template: `
		<docs-preview>
			<button hlmButton color="primary">Primary</button>
			<button hlmButton appearance="outline">Outline</button>
			<button hlmButton appearance="ghost">Ghost</button>
			<button hlmButton appearance="link" color="primary">Link</button>
			<button hlmButton color="primary" disabled>Disabled</button>
		</docs-preview>
	`,
})
export class ButtonBasicExample {}
