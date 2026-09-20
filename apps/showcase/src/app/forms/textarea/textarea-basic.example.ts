import { ChangeDetectionStrategy, Component } from '@angular/core';
import { HlmLabel, HlmTextarea } from '@forge-ui';
import { DocsPreview } from '../../shared/docs';

/** A labelled textarea at its default four rows. */
@Component({
	selector: 'app-textarea-basic-example',
	changeDetection: ChangeDetectionStrategy.OnPush,
	imports: [HlmTextarea, HlmLabel, DocsPreview],
	template: `
		<docs-preview>
			<div class="flex w-full max-w-[26rem] flex-col gap-1.5">
				<label hlmLabel for="textarea-notes">Release notes</label>
				<textarea hlmTextarea id="textarea-notes" rows="4" placeholder="What changed in this release?"></textarea>
			</div>
		</docs-preview>
	`,
})
export class TextareaBasicExample {}
