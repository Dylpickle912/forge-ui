import { ComponentDoc } from '../../shared/docs-model';

/**
 * API reference for Tooltip: everything `<docs-page>` renders below the live examples —
 * the lead, the usage snippet, the props table, the do/don't cards and the a11y notes.
 */

export const TOOLTIP_DOC: ComponentDoc = {
	id: 'tooltip',
	title: 'Tooltip',
	status: 'stable',
	category: 'Overlays',
	ticket: '86bc0kpdg',
	layers: { helm: true, brain: true },
	lead: 'A short, hover- and focus-triggered label. The shell layer supplies delays and the tooltip surface tokens; the core layer owns positioning, touch gestures and the describedby wiring.',
	importLine: "import { HlmTooltip, HlmTooltipTrigger } from '@forge-ui';",
	brainLine: "import { BrnTooltipTrigger } from '@forge-ui';",
	code: `import { Component } from '@angular/core';
import { HlmButton, HlmTooltip, HlmTooltipTrigger } from '@forge-ui';
import { BrnTooltipDirective } from '@forge-ui';

@Component({
  selector: 'app-demo',
  imports: [HlmButton, HlmTooltip, HlmTooltipTrigger, BrnTooltipDirective],
  template: \`
    <!-- plain text: no wrapper needed -->
    <button hlmButton appearance="outline"
            hlmTooltip="Re-runs the last failed job"
            position="above">
      Retry
    </button>

    <!-- rich content: wrap in <hlm-tooltip> and project a template -->
    <hlm-tooltip>
      <ng-template brnTooltipContent>
        <span class="font-medium">Deploy</span> · ⌘↵
      </ng-template>
      <button hlmButton color="primary" hlmTooltipTrigger position="below">Deploy</button>
    </hlm-tooltip>
  \`,
})
export class Demo {}`,
	props: [
		{
			name: 'hlmTooltipTrigger',
			type: 'string | TemplateRef',
			def: '—',
			desc: 'The tooltip content. Aliased as hlmTooltip.',
		},
		{
			name: 'position',
			type: "'above' | 'below' | 'left' | 'right' | 'before' | 'after'",
			def: "'below'",
			desc: 'Preferred placement relative to the trigger.',
		},
		{ name: 'showDelay', type: 'number', def: '250', desc: 'Milliseconds to wait before showing.' },
		{ name: 'hideDelay', type: 'number', def: '100', desc: 'Milliseconds to wait before hiding.' },
		{
			name: 'hlmTooltipDisabled',
			type: 'boolean',
			def: 'false',
			desc: 'Suppresses the tooltip without unwiring the trigger.',
		},
	],
	dos: [
		'Use a tooltip to name an icon-only control.',
		'Keep it to one short line — no links, no buttons.',
		'Leave the default delay so pointer travel does not flash tooltips.',
	],
	donts: [
		"Don't put information the user needs to complete the task in a tooltip.",
		"Don't use a tooltip on a touch-only control.",
		"Don't repeat the visible label of the trigger.",
	],
	a11y: [
		'The trigger is described by the tooltip: a text tooltip is used as its own description, so nothing has to be repeated in aria-describedby.',
		'A templated tooltip has no text to take a description from, so give the trigger an aria-describedby spelling one out.',
		'A disabled tooltip describes nothing, since there is nothing to show.',
		'Tooltips show on keyboard focus, not only on hover.',
		'Escape dismisses an open tooltip.',
	],
};
