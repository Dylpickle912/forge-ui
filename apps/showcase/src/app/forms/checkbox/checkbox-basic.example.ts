import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { HlmCheckbox, HlmLabel } from '@forge-ui';
import { DocsPreview } from '../../shared/docs';

/** Two-way bound, with the label as a second hit target. */
@Component({
	selector: 'app-checkbox-basic-example',
	changeDetection: ChangeDetectionStrategy.OnPush,
	imports: [HlmCheckbox, HlmLabel, DocsPreview],
	template: `
		<docs-preview>
			<div class="flex items-center gap-2.5">
				<hlm-checkbox id="cb-terms" [(checked)]="accepted" />
				<label hlmLabel for="cb-terms">I accept the terms</label>
			</div>
			<span class="font-mono text-xs text-pulsar-text-color-subtle">checked = {{ accepted() }}</span>
		</docs-preview>
	`,
})
export class CheckboxBasicExample {
	protected readonly accepted = signal(false);
}
