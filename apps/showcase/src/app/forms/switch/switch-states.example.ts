import { ChangeDetectionStrategy, Component } from '@angular/core';
import { HlmLabel, HlmSwitch } from '@forge-ui';
import { DocsPreview } from '../../shared/docs';

/** The three sizes, plus disabled in both positions and the error state. */
@Component({
	selector: 'app-switch-states-example',
	changeDetection: ChangeDetectionStrategy.OnPush,
	imports: [HlmSwitch, HlmLabel, DocsPreview],
	template: `
		<docs-preview layout="start">
			<div class="flex items-center gap-2">
				<hlm-switch id="sw-sm" size="sm" [checked]="true" />
				<label hlmLabel for="sw-sm" size="sm">sm</label>
			</div>
			<div class="flex items-center gap-2">
				<hlm-switch id="sw-md" [checked]="true" />
				<label hlmLabel for="sw-md">default</label>
			</div>
			<div class="flex items-center gap-2">
				<hlm-switch id="sw-lg" size="lg" [checked]="true" />
				<label hlmLabel for="sw-lg" size="lg">lg</label>
			</div>

			<span class="h-5 w-px bg-pulsar-border-color-subtle"></span>

			<div class="flex items-center gap-2">
				<hlm-switch id="sw-off" disabled />
				<label hlmLabel for="sw-off" disabled>disabled, off</label>
			</div>
			<div class="flex items-center gap-2">
				<hlm-switch id="sw-on" disabled [checked]="true" />
				<label hlmLabel for="sw-on" disabled>disabled, on</label>
			</div>
			<div class="flex items-center gap-2">
				<hlm-switch id="sw-err" [error]="true" />
				<label hlmLabel for="sw-err" color="error">error</label>
			</div>
		</docs-preview>
	`,
})
export class SwitchStatesExample {}
