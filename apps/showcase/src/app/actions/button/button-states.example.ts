import { ChangeDetectionStrategy, Component } from '@angular/core';
import { HlmButton } from '@forge-ui';
import { DocsPreview } from '../../shared/docs';

/** Disabled, invalid, and the directive applied to an anchor. */
@Component({
	selector: 'app-button-states-example',
	changeDetection: ChangeDetectionStrategy.OnPush,
	imports: [HlmButton, DocsPreview],
	template: `
		<docs-preview layout="start">
			<button hlmButton color="primary">Enabled</button>
			<button hlmButton color="primary" disabled>Disabled</button>
			<button hlmButton appearance="outline" color="error" aria-invalid="true">Invalid</button>
			<a hlmButton appearance="link" color="primary" href="#/button">Anchor</a>
		</docs-preview>
	`,
})
export class ButtonStatesExample {}
