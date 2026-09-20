import { ChangeDetectionStrategy, Component } from '@angular/core';
import { HlmInput, HlmLabel } from '@forge-ui';
import { DocsPreview } from '../../shared/docs';

/** A labelled input — the shape almost every form field takes. */
@Component({
	selector: 'app-input-basic-example',
	changeDetection: ChangeDetectionStrategy.OnPush,
	imports: [HlmInput, HlmLabel, DocsPreview],
	template: `
		<docs-preview>
			<div class="flex w-full max-w-[20rem] flex-col gap-1.5">
				<label hlmLabel for="input-email">Email</label>
				<input hlmInput id="input-email" type="email" placeholder="you@example.com" />
			</div>
		</docs-preview>
	`,
})
export class InputBasicExample {}
