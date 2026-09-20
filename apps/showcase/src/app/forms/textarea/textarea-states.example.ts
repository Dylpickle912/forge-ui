import { ChangeDetectionStrategy, Component } from '@angular/core';
import { HlmLabel, HlmTextarea } from '@forge-ui';
import { DocsPreview } from '../../shared/docs';

/** Fixed height, error, disabled and read-only. */
@Component({
	selector: 'app-textarea-states-example',
	changeDetection: ChangeDetectionStrategy.OnPush,
	imports: [HlmTextarea, HlmLabel, DocsPreview],
	template: `
		<docs-preview layout="grid">
			<div class="flex flex-col gap-1.5">
				<label hlmLabel for="textarea-fixed">Fixed height</label>
				<textarea hlmTextarea id="textarea-fixed" resize="none" rows="3">Dragging the corner is off.</textarea>
			</div>
			<div class="flex flex-col gap-1.5">
				<label hlmLabel for="textarea-error" color="error">Summary</label>
				<textarea hlmTextarea id="textarea-error" [error]="true" rows="3">Too short</textarea>
				<span class="text-xs text-pulsar-error-text">Write at least 40 characters.</span>
			</div>
			<div class="flex flex-col gap-1.5">
				<label hlmLabel for="textarea-disabled" disabled>Template</label>
				<textarea hlmTextarea id="textarea-disabled" disabled rows="3">Managed by your workspace admin.</textarea>
			</div>
			<div class="flex flex-col gap-1.5">
				<label hlmLabel for="textarea-readonly">Generated changelog</label>
				<textarea hlmTextarea id="textarea-readonly" readonly rows="3">Added Label, Input and Textarea.</textarea>
			</div>
		</docs-preview>
	`,
})
export class TextareaStatesExample {}
