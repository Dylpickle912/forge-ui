import { ChangeDetectionStrategy, Component } from '@angular/core';
import { HlmCheckbox, HlmLabel } from '@forge-ui';
import { DocsPreview } from '../../shared/docs';

/** Sizes, plus the disabled and error states. */
@Component({
	selector: 'app-checkbox-states-example',
	changeDetection: ChangeDetectionStrategy.OnPush,
	imports: [HlmCheckbox, HlmLabel, DocsPreview],
	template: `
		<docs-preview layout="start">
			<div class="flex items-center gap-2">
				<hlm-checkbox size="sm" [checked]="true" id="cb-sm" />
				<label hlmLabel for="cb-sm" size="sm">sm</label>
			</div>
			<div class="flex items-center gap-2">
				<hlm-checkbox [checked]="true" id="cb-md" />
				<label hlmLabel for="cb-md">default</label>
			</div>
			<div class="flex items-center gap-2">
				<hlm-checkbox size="lg" [checked]="true" id="cb-lg" />
				<label hlmLabel for="cb-lg" size="lg">lg</label>
			</div>

			<span class="h-5 w-px bg-pulsar-border-color-subtle"></span>

			<div class="flex items-center gap-2">
				<hlm-checkbox disabled id="cb-off" />
				<label hlmLabel for="cb-off" disabled>disabled</label>
			</div>
			<div class="flex items-center gap-2">
				<hlm-checkbox disabled [checked]="true" id="cb-on" />
				<label hlmLabel for="cb-on" disabled>disabled, checked</label>
			</div>
			<div class="flex items-center gap-2">
				<hlm-checkbox [error]="true" id="cb-err" />
				<label hlmLabel for="cb-err" color="error">required</label>
			</div>
		</docs-preview>
	`,
})
export class CheckboxStatesExample {}
