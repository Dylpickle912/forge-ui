import { ChangeDetectionStrategy, Component } from '@angular/core';
import { HlmInputGroup, HlmInputGroupAddon, HlmLabel } from '@forge-ui';
import { DocsPreview } from '../../shared/docs';

/** The three sizes, plus the error and disabled states. */
@Component({
	selector: 'app-input-group-states-example',
	changeDetection: ChangeDetectionStrategy.OnPush,
	imports: [HlmInputGroup, HlmInputGroupAddon, HlmLabel, DocsPreview],
	template: `
		<docs-preview layout="grid">
			<div class="flex flex-col gap-1.5">
				<label hlmLabel for="ig-sm" size="sm">Small</label>
				<div hlmInputGroup size="sm" id="ig-sm-group">
					<span hlmInputGroupAddon aria-hidden="true">@</span>
					<input id="ig-sm" placeholder="handle" />
				</div>
			</div>

			<div class="flex flex-col gap-1.5">
				<label hlmLabel for="ig-lg" size="lg">Large</label>
				<div hlmInputGroup size="lg" id="ig-lg-group">
					<input id="ig-lg" placeholder="subdomain" />
					<span hlmInputGroupAddon>.forge.dev</span>
				</div>
			</div>

			<div class="flex flex-col gap-1.5">
				<label hlmLabel for="ig-error" color="error">Domain</label>
				<div hlmInputGroup [error]="true" id="ig-error-group">
					<span hlmInputGroupAddon aria-hidden="true">https://</span>
					<input id="ig-error" value="not a domain" />
				</div>
				<span class="text-xs text-pulsar-error-text">Enter a valid domain.</span>
			</div>

			<div class="flex flex-col gap-1.5">
				<label hlmLabel for="ig-disabled" disabled>Locked</label>
				<div hlmInputGroup id="ig-disabled-group">
					<span hlmInputGroupAddon aria-hidden="true">#</span>
					<input id="ig-disabled" value="ws_8f21c4" disabled />
				</div>
			</div>
		</docs-preview>
	`,
})
export class InputGroupStatesExample {}
