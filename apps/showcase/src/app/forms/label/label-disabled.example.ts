import { ChangeDetectionStrategy, Component } from '@angular/core';
import { HlmLabel } from '@forge-ui';
import { DocsPreview } from '../../shared/docs';

/** Mirror the control's disabled state onto the label so the pair greys out together. */
@Component({
	selector: 'app-label-disabled-example',
	changeDetection: ChangeDetectionStrategy.OnPush,
	imports: [HlmLabel, DocsPreview],
	template: `
		<docs-preview layout="start">
			<div class="flex flex-col gap-1.5">
				<label hlmLabel for="demo-enabled">Workspace</label>
				<input
					id="demo-enabled"
					value="forge-ui"
					class="h-8 rounded-pulsar-default border border-pulsar-border-color-default bg-pulsar-background-color-default px-2.5 text-sm text-pulsar-text-color-default focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-solid focus-visible:outline-pulsar-primary"
				/>
			</div>
			<div class="flex flex-col gap-1.5">
				<label hlmLabel for="demo-disabled" disabled>Billing plan</label>
				<input
					id="demo-disabled"
					value="Enterprise"
					disabled
					class="h-8 rounded-pulsar-default border border-pulsar-border-color-subtle bg-pulsar-background-color-disabled px-2.5 text-sm text-pulsar-text-color-disabled"
				/>
			</div>
		</docs-preview>
	`,
})
export class LabelDisabledExample {}
