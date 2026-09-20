import { ChangeDetectionStrategy, Component } from '@angular/core';
import { HlmLabel, HlmTextarea } from '@forge-ui';
import { DocsPreview } from '../../shared/docs';

/** Grows with the content, then scrolls once it hits maxRows. */
@Component({
	selector: 'app-textarea-auto-resize-example',
	changeDetection: ChangeDetectionStrategy.OnPush,
	imports: [HlmTextarea, HlmLabel, DocsPreview],
	template: `
		<docs-preview>
			<div class="flex w-full max-w-[26rem] flex-col gap-1.5">
				<label hlmLabel for="textarea-auto">Commit message</label>
				<textarea
					hlmTextarea
					id="textarea-auto"
					autoResize
					[maxRows]="6"
					rows="1"
					placeholder="Type a few lines — the box grows to six rows, then scrolls"
				></textarea>
			</div>
		</docs-preview>
	`,
})
export class TextareaAutoResizeExample {}
