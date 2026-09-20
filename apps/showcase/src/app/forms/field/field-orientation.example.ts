import { ChangeDetectionStrategy, Component } from '@angular/core';
import { HlmField, HlmFieldDescription, HlmInput, HlmLabel } from '@forge-ui';
import { DocsPreview } from '../../shared/docs';

/** The three layouts: stacked, control pushed to the end of the row, and control-first. */
@Component({
	selector: 'app-field-orientation-example',
	changeDetection: ChangeDetectionStrategy.OnPush,
	imports: [HlmField, HlmFieldDescription, HlmInput, HlmLabel, DocsPreview],
	template: `
		<docs-preview>
			<div class="flex w-full max-w-[28rem] flex-col gap-6">
				<hlm-field>
					<label hlmLabel for="field-v">vertical</label>
					<input hlmInput id="field-v" placeholder="Stacked, the default" />
				</hlm-field>

				<hlm-field orientation="horizontal">
					<div>
						<label hlmLabel for="field-h">horizontal</label>
						<p hlmFieldDescription>Text leads, control sits at the end.</p>
					</div>
					<input hlmInput id="field-h" size="sm" class="max-w-[8rem]" value="30" />
				</hlm-field>

				<hlm-field orientation="inline">
					<input type="checkbox" id="field-i" checked class="mt-0.5 accent-pulsar-primary" />
					<div>
						<label hlmLabel for="field-i">inline</label>
						<p hlmFieldDescription>Control leads — checkboxes and switches.</p>
					</div>
				</hlm-field>
			</div>
		</docs-preview>
	`,
})
export class FieldOrientationExample {}
