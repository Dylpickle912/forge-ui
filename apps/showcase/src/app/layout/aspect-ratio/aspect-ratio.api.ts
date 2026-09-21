import { ComponentDoc } from '../../shared/docs-model';

/**
 * API reference for Aspect Ratio: everything `<docs-page>` renders below the live examples —
 * the lead, the usage snippet, the props table, the do/don't cards and the a11y notes.
 */

export const ASPECT_RATIO_DOC: ComponentDoc = {
	id: 'aspect-ratio',
	title: 'Aspect Ratio',
	status: 'new',
	category: 'Layout',
	ticket: '86bc0kmhc',
	layers: { helm: true, brain: false },
	lead: 'Holds its content at a fixed width-to-height ratio, reserving the space before the content arrives. Built on the CSS aspect-ratio property, so it is one element rather than a wrapper and an absolutely positioned child.',
	importLine: "import { HlmAspectRatio } from '@forge-ui';",
	code: `import { Component } from '@angular/core';
import { HlmAspectRatio } from '@forge-ui';

@Component({
  selector: 'app-demo',
  imports: [HlmAspectRatio],
  template: \`
    <div hlmAspectRatio class="rounded-pulsar-default border">
      <img src="/cover.jpg" alt="" />
    </div>

    <div hlmAspectRatio="1" class="rounded-pulsar-default border">
      <img src="/avatar.jpg" alt="" />
    </div>

    <div hlmAspectRatio="21 / 9">
      <iframe title="A video" src="..."></iframe>
    </div>
  \`,
})
export class Demo {}`,
	props: [
		{
			name: 'hlmAspectRatio',
			type: 'string',
			def: "'16 / 9'",
			desc: 'A CSS aspect-ratio value. A string rather than a number, so 16 / 9 can be written as it reads instead of reduced to 1.777… by hand.',
		},
		{ name: 'class', type: 'ClassValue', def: "''", desc: 'Merged over the base classes with hlm().' },
	],
	dos: [
		'Use it for anything whose height you know before its content loads — images, video, embeds.',
		'Give the image an empty alt when the surrounding text already names it.',
		'Round or border the ratio box itself; overflow is clipped, so the content follows.',
	],
	donts: [
		'Don’t use it for text; a ratio box will clip a paragraph that grows.',
		'Don’t set a height alongside it — the ratio is deriving the height from the width.',
		'Don’t reach for the padding-top trick instead; it needs a wrapper and absolute positioning, and the content cannot size anything around it.',
	],
	a11y: [
		'Purely presentational: no role, no name, nothing announced.',
		'Reserving the space stops the reflow that shoves a page around as images load — which matters most to anyone using magnification or reading slowly.',
		'Content is stretched to fill and clipped, so an image that does not match the ratio is cropped rather than breaking the box.',
	],
};
