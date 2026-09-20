import { ChangeDetectionStrategy, Component } from '@angular/core';
import { HlmLabel } from '@forge-ui';
import { DocsPreview } from '../../shared/docs';

/** Colours and sizes, plus the data-required asterisk. */
@Component({
	selector: 'app-label-variants-example',
	changeDetection: ChangeDetectionStrategy.OnPush,
	imports: [HlmLabel, DocsPreview],
	template: `
		<docs-preview layout="start">
			<label hlmLabel>Default</label>
			<label hlmLabel color="subtle">Subtle</label>
			<label hlmLabel color="error">Error</label>

			<span class="h-4 w-px bg-pulsar-border-color-subtle"></span>

			<label hlmLabel size="sm">Small</label>
			<label hlmLabel>Default</label>
			<label hlmLabel size="lg">Large</label>

			<span class="h-4 w-px bg-pulsar-border-color-subtle"></span>

			<label hlmLabel>Required <span data-required aria-hidden="true">*</span></label>
		</docs-preview>
	`,
})
export class LabelVariantsExample {}
