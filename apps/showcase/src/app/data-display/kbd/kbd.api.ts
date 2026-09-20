import { ComponentDoc } from '../../shared/docs-model';

/**
 * API reference for KBD: everything `<docs-page>` renders below the live examples —
 * the lead, the usage snippet, the props table, the do/don't cards and the a11y notes.
 */

export const KBD_DOC: ComponentDoc = {
	id: 'kbd',
	title: 'KBD',
	status: 'new',
	category: 'Data display',
	ticket: '86bc0kn4w',
	layers: { shell: true, core: false },
	lead: 'A keyboard key, styled to look like one. Applied to a <kbd>, because the element already is the semantics — a chord is several of them, not one containing "Ctrl+K".',
	importLine: "import { HlmKbd, HlmKbdGroup } from '@forge-ui';",
	code: `import { Component } from '@angular/core';
import { HlmKbd, HlmKbdGroup } from '@forge-ui';

@Component({
  selector: 'app-demo',
  imports: [HlmKbd, HlmKbdGroup],
  template: \`
    Press <kbd hlmKbd>Esc</kbd> to close.

    <!-- a chord: one key per element, so each is its own word -->
    <span hlmKbdGroup>
      <kbd hlmKbd>Ctrl</kbd> + <kbd hlmKbd>K</kbd>
    </span>

    <!-- where the shortcut matters, spell it out and hide the glyphs -->
    <span hlmKbdGroup aria-label="Command K">
      <kbd hlmKbd aria-hidden="true">⌘</kbd>
      <kbd hlmKbd aria-hidden="true">K</kbd>
    </span>
  \`,
})
export class Demo {}`,
	props: [
		{
			name: 'size',
			type: "'default' | 'sm' | 'lg'",
			def: "'default'",
			desc: '20px, 16px and 24px tall, with a matching min-width so a single letter stays square.',
		},
		{
			name: 'hlmKbdGroup',
			type: 'directive',
			def: '—',
			desc: 'Holds a chord together, sizing and spacing the separators between keys.',
		},
		{ name: 'class', type: 'ClassValue', def: "''", desc: 'Merged over the variant classes with hlm().' },
	],
	dos: [
		'Use one <kbd> per key, so each is its own word to a screen reader.',
		'Give a group an aria-label spelling the shortcut out when the glyphs would be read badly.',
		'Match the key names to the platform the user is actually on.',
	],
	donts: [
		'Don’t put a whole chord inside one <kbd>; it becomes a run of punctuation to read.',
		'Don’t rely on a KBD to register the shortcut — it is a label, and the binding is your job.',
		'Don’t use it for on-screen buttons; a key is something on the keyboard.',
	],
	a11y: [
		'<kbd> is the semantics, so the directive only styles it.',
		'Modifier glyphs are announced inconsistently — "⌘" is sometimes skipped entirely — so where the shortcut matters, label the group and mark the keys aria-hidden.',
		'The keys are not focusable and take no role; they are text describing an input, not an input.',
	],
};
