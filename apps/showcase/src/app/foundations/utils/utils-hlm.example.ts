import { ChangeDetectionStrategy, Component } from '@angular/core';
import { FOCUS_OUTLINE, hlm } from '@forge-ui';
import { DocsPreview } from '../../shared/docs';

/**
 * What `hlm()` actually does, shown against plain concatenation.
 *
 * The conflicting case is the one that matters: with a template string both utilities land in
 * the class list and the winner is whichever CSS rule happens to come later in the stylesheet.
 */
@Component({
	selector: 'app-utils-hlm-example',
	changeDetection: ChangeDetectionStrategy.OnPush,
	imports: [DocsPreview],
	template: `
		<docs-preview>
			<div class="flex w-full max-w-[40rem] flex-col gap-3">
				@for (row of rows; track row.label) {
					<div class="flex flex-col gap-1">
						<span class="text-xs text-pulsar-text-color-subtle">{{ row.label }}</span>
						<code class="rounded-pulsar-default bg-pulsar-background-color-subtle px-2 py-1 font-mono text-xs">
							{{ row.input }}
						</code>
						<code class="px-2 font-mono text-xs text-pulsar-primary-text">→ {{ row.output }}</code>
					</div>
				}
			</div>
		</docs-preview>
	`,
})
export class UtilsHlmExample {
	protected readonly rows = [
		{
			label: 'conflicting padding — the later one wins outright',
			input: "hlm('px-2 py-1', 'px-4')",
			output: hlm('px-2 py-1', 'px-4'),
		},
		{
			label: 'conditionals, the clsx part',
			input: "hlm('text-sm', false && 'hidden', ['font-medium'])",
			output: hlm('text-sm', false && 'hidden', ['font-medium']),
		},
		{
			label: 'the shared focus indicator, merged in',
			input: "hlm('rounded-pulsar-default', FOCUS_OUTLINE)",
			output: hlm('rounded-pulsar-default', FOCUS_OUTLINE),
		},
		{
			label: 'nothing to resolve — left alone',
			input: "hlm('flex items-center gap-2')",
			output: hlm('flex items-center gap-2'),
		},
	];
}
