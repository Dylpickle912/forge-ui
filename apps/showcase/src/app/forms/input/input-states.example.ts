import { ChangeDetectionStrategy, Component } from '@angular/core';
import { HlmInput, HlmLabel } from '@forge-ui';
import { DocsPreview } from '../../shared/docs';

/** Error, disabled and read-only, each with the label that belongs to it. */
@Component({
	selector: 'app-input-states-example',
	changeDetection: ChangeDetectionStrategy.OnPush,
	imports: [HlmInput, HlmLabel, DocsPreview],
	template: `
		<docs-preview layout="grid">
			<div class="flex flex-col gap-1.5">
				<label hlmLabel for="input-error" color="error">Email</label>
				<input hlmInput id="input-error" [error]="true" value="not-an-email" />
				<span class="text-xs text-pulsar-error-text">Enter a valid email address.</span>
			</div>
			<div class="flex flex-col gap-1.5">
				<label hlmLabel for="input-disabled" disabled>Billing plan</label>
				<input hlmInput id="input-disabled" disabled value="Enterprise" />
			</div>
			<div class="flex flex-col gap-1.5">
				<label hlmLabel for="input-readonly">Workspace id</label>
				<input hlmInput id="input-readonly" readonly value="ws_8f21c4" />
			</div>
		</docs-preview>
	`,
})
export class InputStatesExample {}
