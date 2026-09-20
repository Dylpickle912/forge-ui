import { ChangeDetectionStrategy, Component } from '@angular/core';
import { FOCUS_OUTLINE, hlm } from '@forge-ui';
import { DocsPreview } from '../../shared/docs';

/**
 * Tab between these two. Both were written to have a focus outline; only one does.
 *
 * The broken one pairs `outline-none` with `focus-visible:outline-2`. The resting style sets
 * outline-style to none, the focus style only sets a width, and nothing ever renders — which
 * looks completely correct in source and in a screenshot.
 */
@Component({
	selector: 'app-utils-focus-example',
	changeDetection: ChangeDetectionStrategy.OnPush,
	imports: [DocsPreview],
	template: `
		<docs-preview layout="start">
			<div class="flex flex-col gap-1.5">
				<span class="text-xs text-pulsar-text-color-subtle">FOCUS_OUTLINE</span>
				<button type="button" [class]="good" id="utils-focus-good">Tab to me</button>
			</div>

			<div class="flex flex-col gap-1.5">
				<span class="text-xs text-pulsar-text-color-subtle">outline-none + focus-visible:outline-2</span>
				<button type="button" [class]="bad" id="utils-focus-bad">Then me</button>
			</div>
		</docs-preview>
	`,
})
export class UtilsFocusExample {
	private readonly base =
		'h-8 cursor-pointer rounded-pulsar-default border border-pulsar-border-color-default bg-pulsar-background-color-default px-3 text-sm text-pulsar-text-color-default';

	protected readonly good = hlm(this.base, FOCUS_OUTLINE);
	protected readonly bad = hlm(
		this.base,
		'outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pulsar-primary',
	);
}
