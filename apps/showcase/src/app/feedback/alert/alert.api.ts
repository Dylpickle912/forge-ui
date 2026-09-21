import { ComponentDoc } from '../../shared/docs-model';

/**
 * API reference for Alert: everything `<docs-page>` renders below the live examples —
 * the lead, the usage snippet, the props table, the do/don't cards and the a11y notes.
 */

export const ALERT_DOC: ComponentDoc = {
	id: 'alert',
	title: 'Alert',
	status: 'new',
	category: 'Feedback',
	ticket: '86bc0kmez',
	layers: { helm: true, brain: false },
	lead: 'An inline message with an icon, title and description. Its role is a choice, not a default: a message already on the page needs none, one that appears in response to something should be announced.',
	importLine: "import { HlmAlert, HlmAlertTitle, HlmAlertDescription } from '@forge-ui';",
	code: `import { Component } from '@angular/core';
import { HlmAlert, HlmAlertDescription, HlmAlertIcon, HlmAlertTitle } from '@forge-ui';

@Component({
  selector: 'app-demo',
  imports: [HlmAlert, HlmAlertIcon, HlmAlertTitle, HlmAlertDescription],
  template: \`
    <!-- already on the page: content, not an announcement -->
    <div hlmAlert color="info">
      <span hlmAlertIcon>i</span>
      <div>
        <h4 hlmAlertTitle>Previews are enabled</h4>
        <p hlmAlertDescription>Every pull request gets its own URL.</p>
      </div>
    </div>

    <!-- appeared because something failed: announce it -->
    <div hlmAlert color="error" role="alert">
      <span hlmAlertIcon>!</span>
      <div>
        <h4 hlmAlertTitle>Deploy failed</h4>
        <p hlmAlertDescription>The build step exited with code 1.</p>
      </div>
    </div>
  \`,
})
export class Demo {}`,
	props: [
		{
			name: 'color',
			type: "'default' | 'info' | 'success' | 'warning' | 'error'",
			def: "'default'",
			desc: 'Semantic tint. The description inherits it, so the message reads as one voice.',
		},
		{
			name: 'role',
			type: "'none' | 'status' | 'alert'",
			def: "'none'",
			desc: 'none for a message already on the page; status announces at the next pause; alert interrupts. Reserve alert for what genuinely cannot wait.',
		},
		{
			name: 'hlmAlertIcon',
			type: 'directive',
			def: '—',
			desc: 'The leading glyph. aria-hidden, since it restates the colour and the colour restates the words.',
		},
		{
			name: 'hlmAlertTitle / hlmAlertDescription',
			type: 'directive',
			def: '—',
			desc: 'Heading and body. Put the title on a real heading element at the level your page calls for.',
		},
	],
	dos: [
		'Leave role="none" for a message that is part of the page when it loads.',
		'Use role="status" for something that appeared but can wait — a saved confirmation.',
		'Say what happened and what to do about it, not just that something went wrong.',
	],
	donts: [
		'Don’t use role="alert" by default; it cuts across whatever the screen reader was saying.',
		'Don’t use an inline alert to ask a question — that is Alert Dialog.',
		'Don’t rely on the colour or the icon to carry the meaning; the words do.',
	],
	a11y: [
		'The role is an input because the right one depends on when the message appears, and a wrong role is worse than none.',
		'role="status" is announced at the next pause; role="alert" interrupts immediately, so it is reserved for the urgent.',
		'The icon is aria-hidden — it restates the colour, which restates the words.',
		'Every colour keeps at least 4.5:1 against its own tinted background in both themes.',
	],
};
