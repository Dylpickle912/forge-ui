import { ComponentDoc } from '../../shared/docs-model';

/**
 * API reference for Command: everything `<docs-page>` renders below the live examples —
 * the lead, the usage snippet, the props table, the do/don't cards and the a11y notes.
 */

export const COMMAND_DOC: ComponentDoc = {
	id: 'command',
	title: 'Command',
	status: 'new',
	category: 'Navigation',
	ticket: '86bc0kmu7',
	layers: { helm: true, brain: true },
	lead: 'A searchable command palette: a filter box over a grouped list, keyboard-first throughout. A combobox rather than a menu, because focus has to stay in the input while the user types.',
	importLine: "import { HlmCommand, HlmCommandInput, HlmCommandItem } from '@forge-ui';",
	brainLine: "import { BrnCommand } from '@forge-ui';",
	code: `import { Component } from '@angular/core';
import {
  HlmCommand, HlmCommandEmpty, HlmCommandGroup, HlmCommandGroupLabel,
  HlmCommandInput, HlmCommandItem, HlmCommandList,
} from '@forge-ui';
import { BrnCommand } from '@forge-ui';

@Component({
  selector: 'app-demo',
  imports: [
    HlmCommand, HlmCommandInput, HlmCommandList, HlmCommandGroup,
    HlmCommandGroupLabel, HlmCommandItem, HlmCommandEmpty, BrnCommand,
  ],
  template: \`
    <div hlmCommand #c="brnCommand">
      <input hlmCommandInput placeholder="Type a command…" aria-label="Search commands" />

      <div hlmCommandList>
        <div hlmCommandGroup>
          <div hlmCommandGroupLabel>Projects</div>

          <!-- the value is what gets matched: put synonyms here -->
          <div hlmCommandItem="new project create add" (selected)="run('new')">
            New project
          </div>
          <div hlmCommandItem (selected)="run('import')">Import from Git</div>
        </div>

        @if (c.empty()) {
          <div hlmCommandEmpty>Nothing matches “{{ c.query() }}”.</div>
        }
      </div>
    </div>
  \`,
})
export class Demo {
  protected run(id: string): void {}
}

// usually mounted inside a Dialog, opened with ⌘K`,
	props: [
		{ name: 'query', type: 'string', def: "''", desc: 'The filter text, two-way with [(query)].' },
		{
			name: 'hlmCommandItem',
			type: 'string',
			def: '—',
			desc: 'What the filter matches against. Defaults to the item’s own text; set it to add synonyms and keywords the label does not show.',
		},
		{
			name: 'visible() / empty()',
			type: 'Signal',
			def: '—',
			desc: 'The matching items, and whether there are none — for rendering the empty state.',
		},
		{ name: '(selected)', type: 'output<void>', def: '—', desc: 'On an item, when it is chosen. The palette also emits the item.' },
		{
			name: 'disabled (item)',
			type: 'boolean',
			def: 'false',
			desc: 'Excluded from the results entirely rather than shown and refused.',
		},
	],
	dos: [
		'Put synonyms in the item value — nobody remembers whether it is "New project" or "Create project".',
		'Render an empty state; a palette that goes blank looks broken.',
		'Mount it in a Dialog and open it from a shortcut, which is what people expect of a palette.',
	],
	donts: [
		'Don’t move focus to the items; the user is typing, and focus must stay in the input.',
		'Don’t filter by prefix — substring matching is the whole point of the control.',
		'Don’t leave a group heading over an empty group when filtering; hide it with the group.',
	],
	a11y: [
		'A combobox over a listbox, not a menu. Focus stays in the input and the highlighted item is pointed at with aria-activedescendant, so the arrows move the highlight while keystrokes keep reaching the field.',
		'The highlight is styled from data-active rather than :focus, since nothing inside the list is ever focused.',
		'Filtering never leaves a hidden item highlighted — the active item moves the moment it stops matching, so Enter cannot fire a command the user can no longer see.',
		'Group headings hide with their groups, so filtering does not leave a label floating over empty space.',
	],
};
