import { ComponentDoc } from '../../shared/docs-model';

/**
 * API reference for Menu: everything `<docs-page>` renders below the live examples —
 * the lead, the usage snippet, the props table, the do/don't cards and the a11y notes.
 */

export const MENU_DOC: ComponentDoc = {
	id: 'menu',
	title: 'Menu',
	status: 'new',
	category: 'Navigation',
	ticket: '86bc0kn5y',
	layers: { helm: true, brain: true },
	lead: 'A dropdown of choices, built on the Popover overlay. Adds the semantics and keyboard contract a menu needs on top of it: roving focus across items, typeahead, and closing when something is chosen.',
	importLine: "import { HlmMenuContent, HlmMenuItem } from '@forge-ui';",
	brainLine: "import { BrnMenu, BrnMenuTrigger } from '@forge-ui';",
	code: `import { Component } from '@angular/core';
import { HlmButton, HlmMenuContent, HlmMenuItem, HlmMenuLabel, HlmMenuSeparator, HlmMenuShortcut } from '@forge-ui';
import { BrnMenu, BrnMenuContent, BrnMenuItem, BrnMenuTrigger } from '@forge-ui';

@Component({
  selector: 'app-demo',
  imports: [
    HlmButton, HlmMenuContent, HlmMenuItem, HlmMenuLabel, HlmMenuSeparator, HlmMenuShortcut,
    BrnMenu, BrnMenuContent, BrnMenuItem, BrnMenuTrigger,
  ],
  template: \`
    <brn-menu #menu side="bottom" align="start">
      <div hlmMenuContent *brnMenuContent>
        <div hlmMenuLabel>Workspace</div>
        <button hlmMenuItem (selected)="rename()">
          Rename <span hlmMenuShortcut>⌘R</span>
        </button>
        <button hlmMenuItem (selected)="duplicate()">Duplicate</button>
        <div hlmMenuSeparator></div>
        <button hlmMenuItem color="error" (selected)="remove()">Delete</button>
      </div>
    </brn-menu>

    <button hlmButton appearance="outline" [brnMenuTriggerFor]="menu">Actions</button>
  \`,
})
export class Demo {}`,
	props: [
		{
			name: 'side / align',
			type: "'top'|'right'|'bottom'|'left' / 'start'|'center'|'end'",
			def: "'bottom' / 'center'",
			desc: 'Inherited from Popover, along with sideOffset and alignOffset. Flips when it would overflow.',
		},
		{
			name: 'brnMenuTriggerFor',
			type: 'BrnMenu',
			def: '—',
			desc: 'The menu this button opens. ArrowDown and ArrowUp open it onto the first or last item.',
		},
		{
			name: 'disabled (item)',
			type: 'boolean',
			def: 'false',
			desc: 'Skipped by the arrow keys and by typeahead rather than focused and ignored.',
		},
		{
			name: 'keepOpen (item)',
			type: 'boolean',
			def: 'false',
			desc: 'Leave the menu open after choosing — for a list of toggles the user is likely to flip several of.',
		},
		{ name: '(selected)', type: 'output<void>', def: '—', desc: 'Emitted when the item is chosen.' },
		{
			name: 'hlmMenuLabel / hlmMenuSeparator / hlmMenuShortcut',
			type: 'directive',
			def: '—',
			desc: 'A heading over a run of items, a rule between groups, and the shortcut at the end of an item.',
		},
	],
	dos: [
		'Name items by the verb they perform — Rename, not Name.',
		'Group related items and separate the destructive one.',
		'Use keepOpen for a menu of toggles so the user is not reopening it each time.',
	],
	donts: [
		"Don't put a form inside a menu — it is a list of choices.",
		"Don't use a menu where two or three buttons would fit on the page.",
		"Don't rely on the shortcut text to register the shortcut; that is your keybinding layer's job.",
	],
	a11y: [
		'The trigger advertises aria-haspopup="menu"; the panel is role="menu" with role="menuitem" buttons.',
		'The menu is one tab stop, not many: opening it moves focus to the first item and the arrows move between them, so the first ArrowDown is not spent getting in.',
		'Typeahead accumulates letters briefly, so "se" finds Settings; repeating one letter cycles the items starting with it, as a native menu does.',
		'Hovering an item focuses it, so the pointer and the keyboard share one highlight instead of showing two.',
		'Escape and an outside click close it, and focus returns to the trigger — inherited from the Popover it is built on.',
		'The separator is role="none", so it is not announced as an item to count through.',
	],
};
