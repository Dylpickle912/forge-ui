import { ComponentDoc } from '../../shared/docs-model';

/**
 * API reference for Avatar: everything `<docs-page>` renders below the live examples —
 * the lead, the usage snippet, the props table, the do/don't cards and the a11y notes.
 */

export const AVATAR_DOC: ComponentDoc = {
	id: 'avatar',
	title: 'Avatar',
	status: 'new',
	category: 'Data display',
	ticket: '86bc0kmj2',
	layers: { helm: true, brain: true },
	lead: 'A picture with a stand-in for when there is not one. The fallback shows until the image has actually loaded, and again if it fails — so a slow image never flashes initials and a broken one never leaves an empty box.',
	importLine: "import { HlmAvatar, HlmAvatarFallback, HlmAvatarImage } from '@forge-ui';",
	brainLine: "import { BrnAvatar } from '@forge-ui';",
	code: `import { Component } from '@angular/core';
import { HlmAvatar, HlmAvatarFallback, HlmAvatarImage } from '@forge-ui';

@Component({
  selector: 'app-demo',
  imports: [HlmAvatar, HlmAvatarImage, HlmAvatarFallback],
  template: \`
    <span hlmAvatar role="img" aria-label="Dylan Benedict">
      <img hlmAvatarImage src="/avatars/dylan.jpg" alt="" />
      <span hlmAvatarFallback>DB</span>
    </span>

    <!-- no picture: the fallback simply stays -->
    <span hlmAvatar shape="square" role="img" aria-label="Acme Corp">
      <span hlmAvatarFallback>AC</span>
    </span>
  \`,
})
export class Demo {}`,
	props: [
		{
			name: 'size',
			type: "'default' | 'sm' | 'lg' | 'xl'",
			def: "'default'",
			desc: '40px default, 32px sm, 48px lg, 64px xl. The text inside scales with it.',
		},
		{
			name: 'shape',
			type: "'circle' | 'square'",
			def: "'circle'",
			desc: 'Circle for people, square for organisations and things — the convention most interfaces already follow.',
		},
		{
			name: 'src (image)',
			type: 'string | null',
			def: 'undefined',
			desc: 'An absent or empty src counts as a failure, so a record with no picture shows its fallback rather than an empty box.',
		},
		{
			name: 'imageState()',
			type: "Signal<'idle' | 'loading' | 'loaded' | 'error'>",
			def: "'idle'",
			desc: 'Exposed on BrnAvatar for anything that wants to react — a skeleton while loading, say.',
		},
	],
	dos: [
		'Give the avatar an accessible name with role="img" and aria-label, naming the person.',
		'Leave the inner img alt empty — the wrapper already carries the name, and repeating it says everything twice.',
		'Use initials or an icon as the fallback, whichever your data supports.',
	],
	donts: [
		"Don't rely on the initials to identify anyone in assistive tech — \"DB\" read aloud tells nobody who this is.",
		"Don't put an avatar on its own as a link target; pair it with the name.",
		"Don't stack avatars so tightly the fallbacks become unreadable.",
	],
	a11y: [
		'The avatar as a whole carries the accessible name; the fallback is aria-hidden, because initials are a visual shorthand rather than a name.',
		'Only one of the image and the fallback is ever visible, so assistive tech never announces both.',
		'Changing the src resets the state, so swapping avatars shows the fallback again rather than leaving the previous person’s picture in place while the new one loads.',
	],
};
