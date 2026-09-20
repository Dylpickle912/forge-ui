import { ComponentDoc, DocGroup } from './docs-model';

/**
 * Single source of truth for the showcase.
 *
 * Every page's header, Usage snippet, API table, Do/Don't cards and a11y notes come from here,
 * and the sidebar, the overview library index and the prev/next pager are all derived from it.
 * Adding a component page means: add a doc below, add it to {@link DOC_GROUPS}, and point a
 * lazy route at a page component that renders `<docs-page [doc]="doc">` with its live demos.
 */

export const OVERVIEW_DOC: ComponentDoc = {
	id: 'overview',
	title: 'Forge UI',
	status: 'shipped',
	lead: 'An Angular component library in two layers: headless behaviour primitives and Tailwind-styled shells built on top of them. Fork of spartan, trimmed to just the components.',
	importLine: "import { HlmButton } from '@forge-ui';",
	engineLine: "import { CorButton } from '@forge-ui/engine';",
	code: `// standalone component, tree-shakeable imports
import { Component } from '@angular/core';
import { HlmButton, HlmIcon } from '@forge-ui';

@Component({
  selector: 'app-demo',
  imports: [HlmButton, HlmIcon],
  template: \`
    <button hlmButton color="primary">Forge it</button>
  \`,
})
export class Demo {}`,
	props: [
		{
			name: 'hlm()',
			type: '(...classes: ClassValue[]) => string',
			def: '—',
			desc: 'clsx + tailwind-merge helper every shell directive uses to merge your class with its variants.',
		},
		{
			name: 'ForgeThemeService',
			type: 'Injectable',
			def: '—',
			desc: 'Light / dark / system mode, persisted to localStorage under app-forge-theme-mode and applied as .dark on <html>.',
		},
		{
			name: 'IconRegistryService',
			type: 'Injectable',
			def: '—',
			desc: 'Registers icon sets (the shipped Lucide and Phosphor fonts, or SVG literals) consumed by <hlm-icon>.',
		},
	],
	dos: [
		'Import from the deep entry point you need so unused components tree-shake out.',
		'Theme through the --theme-pulsar-* CSS variables rather than overriding component classes.',
		'Reach for the cor* engine layer when you have your own design system.',
	],
	donts: [
		"Don't hand-edit generated Tailwind classes on shell directives — pass class and let hlm() merge.",
		"Don't mix the engine and shell layers for the same component instance.",
		"Don't ship the whole barrel import in a lazy route.",
	],
	a11y: [
		'Every engine primitive owns its ARIA wiring, focus trap and keyboard contract — the shell layer only adds classes.',
		'Colour tokens meet 4.5:1 against their paired surface in both light and dark themes.',
		'All interactive elements keep a 2px offset focus ring driven by focus-visible.',
	],
};

export const BUTTON_DOC: ComponentDoc = {
	id: 'button',
	title: 'Button',
	status: 'shipped',
	lead: 'A directive, not a component — apply hlmButton to any <button> or <a> and pick appearance, color and size. Behaviour (disabled semantics, click suppression) comes from CorButton.',
	importLine: "import { HlmButton } from '@forge-ui';",
	engineLine: "import { CorButton } from '@forge-ui/engine';",
	code: `import { Component } from '@angular/core';
import { HlmButton } from '@forge-ui';

@Component({
  selector: 'app-demo',
  imports: [HlmButton],
  template: \`
    <button hlmButton appearance="flat" color="primary">Primary</button>
    <button hlmButton appearance="outline" color="error" size="sm">Delete</button>
    <button hlmButton appearance="ghost" color="success">Save</button>
    <a hlmButton appearance="link" href="#">Read the docs</a>
  \`,
})
export class Demo {}`,
	props: [
		{
			name: 'appearance',
			type: "'flat' | 'outline' | 'ghost' | 'link'",
			def: "'flat'",
			desc: 'Visual weight. Compound variants pair it with color.',
		},
		{
			name: 'color',
			type: "'default' | 'primary' | 'success' | 'error' | 'warning' | 'info'",
			def: "'default'",
			desc: 'Semantic intent; also drives the focus ring colour.',
		},
		{
			name: 'size',
			type: "'default' | 'sm' | 'lg' | 'icon' | 'icon-sm' | 'icon-lg'",
			def: "'default'",
			desc: '32px default, 24px sm, 40px lg. Icon sizes are square.',
		},
		{
			name: 'disabled',
			type: 'boolean',
			def: 'false',
			desc: 'Forwarded to CorButton: sets data-disabled, drops opacity and suppresses clicks.',
		},
		{ name: 'class', type: 'ClassValue', def: "''", desc: 'Merged over the variant classes with hlm().' },
	],
	dos: [
		'Use one flat primary button per view as the clear next step.',
		'Pair destructive actions with outline or ghost until the confirm step.',
		'Give icon-only buttons an aria-label.',
	],
	donts: [
		"Don't override height with utility classes — use size.",
		"Don't use link appearance inside a button group.",
		"Don't stack two flat primary buttons side by side.",
	],
	a11y: [
		'Disabled buttons keep tabindex handling from CorButton so screen readers still announce them.',
		'focus-visible renders a 2px outline offset by 2px in the button colour.',
		'aria-invalid renders the error border automatically.',
	],
};

export const DIALOG_DOC: ComponentDoc = {
	id: 'dialog',
	title: 'Dialog',
	status: 'shipped',
	lead: 'Modal surface built on the CDK overlay. Open it declaratively with corDialogTriggerFor or imperatively through HlmDialogService, which wraps your component in a styled panel.',
	importLine: "import { HlmDialogService } from '@forge-ui';",
	engineLine: "import { CorDialogRef } from '@forge-ui/engine';",
	code: `import { Component, inject } from '@angular/core';
import { HlmButton, HlmDialogService } from '@forge-ui';
import { EditProfile } from './edit-profile';

@Component({
  selector: 'app-demo',
  imports: [HlmButton],
  template: \`<button hlmButton (click)="open()">Edit profile</button>\`,
})
export class Demo {
  private readonly dialog = inject(HlmDialogService);

  public open(): void {
    this.dialog.open(EditProfile, {
      contentClass: 'sm:max-w-[28rem]',
      closeOnBackdropClick: false,
      data: { userId: 7 },
    });
  }
}`,
	props: [
		{
			name: 'role',
			type: "'dialog' | 'alertdialog'",
			def: "'dialog'",
			desc: 'Use alertdialog for destructive confirmations.',
		},
		{
			name: 'closeOnBackdropClick',
			type: 'boolean',
			def: 'true',
			desc: 'Set false for forms with unsaved input.',
		},
		{ name: 'disableClose', type: 'boolean', def: 'false', desc: 'Blocks Escape and backdrop dismissal entirely.' },
		{
			name: 'autoFocus',
			type: 'AutoFocusTarget | string',
			def: "'first-tabbable'",
			desc: 'Element focused when the panel opens.',
		},
		{
			name: 'contentClass',
			type: 'string',
			def: 'undefined',
			desc: 'Merged onto the panel — the usual place to set max-width.',
		},
		{
			name: 'data',
			type: 'DialogContext',
			def: 'undefined',
			desc: 'Injected into the opened component through DIALOG_DATA.',
		},
	],
	dos: [
		'Name the primary action by its verb — Delete, not OK.',
		'Set disableClose on flows that would lose user input.',
		'Keep a dialog to one decision.',
	],
	donts: [
		"Don't open a dialog from a dialog.",
		"Don't use a dialog for non-blocking feedback — use a toast.",
		"Don't let content scroll the page behind the backdrop.",
	],
	a11y: [
		'Focus is trapped inside the panel and restored to the trigger on close (restoreFocus).',
		'The trigger carries aria-haspopup="dialog", aria-expanded and aria-controls.',
		'ariaLabelledBy and ariaDescribedBy are wired from hlmDialogTitle and hlmDialogDescription.',
	],
};

export const SHEET_DOC: ComponentDoc = {
	id: 'sheet',
	title: 'Sheet',
	status: 'shipped',
	lead: 'An edge-anchored dialog. Same overlay machinery as Dialog, positioned against one side of the viewport and sized to its content.',
	importLine: "import { HlmSheet, HlmSheetContent } from '@forge-ui';",
	engineLine: "import { CorSheetContent } from '@forge-ui/engine';",
	code: `import { Component } from '@angular/core';
import {
  HlmButton, HlmSheet, HlmSheetContent,
  HlmSheetHeader, HlmSheetTitle, HlmSheetDescription,
} from '@forge-ui';
import { CorDialogTrigger, CorSheetContent } from '@forge-ui/engine';

@Component({
  selector: 'app-demo',
  imports: [
    HlmButton, HlmSheet, HlmSheetContent, HlmSheetHeader,
    HlmSheetTitle, HlmSheetDescription, CorDialogTrigger, CorSheetContent,
  ],
  template: \`
    <hlm-sheet #sheet side="right">
      <hlm-sheet-content *corSheetContent>
        <hlm-sheet-header>
          <h3 hlmSheetTitle>Workspace settings</h3>
          <p hlmSheetDescription>Applies to every project in this workspace.</p>
        </hlm-sheet-header>
      </hlm-sheet-content>
    </hlm-sheet>

    <button hlmButton [corDialogTriggerFor]="sheet">Open sheet</button>
  \`,
})
export class Demo {}`,
	props: [
		{
			name: 'side',
			type: "'top' | 'right' | 'bottom' | 'left'",
			def: "'right'",
			desc: 'Viewport edge the panel is anchored to.',
		},
		{ name: 'hasBackdrop', type: 'boolean', def: 'true', desc: 'Renders the dimming overlay behind the panel.' },
		{
			name: 'closeOnBackdropClick',
			type: 'boolean',
			def: 'true',
			desc: 'Dismiss when the backdrop is clicked.',
		},
		{
			name: 'state',
			type: "'open' | 'closed' | null",
			def: 'null',
			desc: 'Drive the sheet from your own signal instead of a trigger.',
		},
		{ name: 'stateChanged', type: 'output<CorDialogState>', def: '—', desc: 'Emits on every open/close transition.' },
	],
	dos: [
		'Use a sheet for a side task that keeps the page context visible.',
		'Anchor navigation sheets to the leading edge and detail sheets to the trailing edge.',
		'Give the panel a title so the overlay is labelled.',
	],
	donts: [
		"Don't put a multi-step wizard in a sheet — use a route.",
		"Don't open a sheet over a dialog.",
		"Don't rely on the backdrop alone to dismiss; keep a visible close control.",
	],
	a11y: [
		'The panel is a CDK dialog: focus is trapped and returned to the trigger on close.',
		'hlmSheetTitle and hlmSheetDescription supply the accessible name and description.',
		'Escape closes the sheet unless disableClose is set.',
	],
};

export const POPOVER_DOC: ComponentDoc = {
	id: 'popover',
	title: 'Popover',
	status: 'shipped',
	lead: 'A non-modal overlay anchored to its trigger. CorPopover extends the dialog primitive with side / align positioning and no backdrop, so the page stays interactive.',
	importLine: "import { HlmPopoverContent } from '@forge-ui';",
	engineLine: "import { CorPopover, CorPopoverTrigger } from '@forge-ui/engine';",
	code: `import { Component } from '@angular/core';
import { HlmButton, HlmPopoverContent } from '@forge-ui';
import { CorPopover, CorPopoverContent, CorPopoverTrigger } from '@forge-ui/engine';

@Component({
  selector: 'app-demo',
  imports: [
    HlmButton, HlmPopoverContent,
    CorPopover, CorPopoverContent, CorPopoverTrigger,
  ],
  template: \`
    <cor-popover #popover side="bottom" align="center" [sideOffset]="8">
      <div hlmPopoverContent *corPopoverContent>
        <p class="text-sm">Builds run on every push to a tracked branch.</p>
      </div>
    </cor-popover>

    <button hlmButton appearance="outline" [corPopoverTriggerFor]="popover">
      Build settings
    </button>
  \`,
})
export class Demo {}`,
	props: [
		{
			name: 'side',
			type: "'top' | 'right' | 'bottom' | 'left'",
			def: "'bottom'",
			desc: 'Preferred edge of the trigger to attach to; flips when it would overflow.',
		},
		{ name: 'align', type: "'start' | 'center' | 'end'", def: "'center'", desc: 'Alignment along the chosen side.' },
		{ name: 'sideOffset', type: 'number', def: '5', desc: 'Gap in px between the trigger and the panel.' },
		{ name: 'alignOffset', type: 'number', def: '0', desc: 'Shift in px along the alignment axis.' },
		{
			name: 'closeOnOutsidePointerEvents',
			type: 'boolean',
			def: 'true',
			desc: 'Dismiss on a pointer event outside the panel.',
		},
	],
	dos: [
		'Keep popover content short — it is a footnote, not a page.',
		'Match the panel width to the trigger when it is a menu-like list.',
		'Use a popover when the page behind must stay usable; use a dialog when it must not.',
	],
	donts: [
		"Don't put a form that can fail validation in a popover.",
		"Don't nest popovers.",
		"Don't open a popover on hover — that is a tooltip.",
	],
	a11y: [
		'The trigger carries aria-haspopup, aria-expanded and aria-controls from CorDialogTrigger.',
		'Escape closes the panel and returns focus to the trigger.',
		'The panel exposes data-state="open" | "closed" for enter/exit animation hooks.',
	],
};

export const TOOLTIP_DOC: ComponentDoc = {
	id: 'tooltip',
	title: 'Tooltip',
	status: 'shipped',
	lead: 'A short, hover- and focus-triggered label. The shell layer supplies delays and the tooltip surface tokens; the engine owns positioning, touch gestures and the describedby wiring.',
	importLine: "import { HlmTooltip, HlmTooltipTrigger } from '@forge-ui';",
	engineLine: "import { CorTooltipTrigger } from '@forge-ui/engine';",
	code: `import { Component } from '@angular/core';
import { HlmButton, HlmTooltip, HlmTooltipTrigger } from '@forge-ui';
import { CorTooltipDirective } from '@forge-ui/engine';

@Component({
  selector: 'app-demo',
  imports: [HlmButton, HlmTooltip, HlmTooltipTrigger, CorTooltipDirective],
  template: \`
    <!-- plain text: no wrapper needed -->
    <button hlmButton appearance="outline"
            hlmTooltip="Re-runs the last failed job"
            position="above">
      Retry
    </button>

    <!-- rich content: wrap in <hlm-tooltip> and project a template -->
    <hlm-tooltip>
      <ng-template corTooltipContent>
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
		'The trigger is wired with aria-describedby pointing at the tooltip content.',
		'Tooltips show on keyboard focus, not only on hover.',
		'Escape dismisses an open tooltip.',
	],
};

export const SPINNER_DOC: ComponentDoc = {
	id: 'spinner',
	title: 'Spinner',
	status: 'shipped',
	lead: 'An indeterminate progress indicator sized in em, so it inherits the type scale of whatever it sits in. Projected content becomes its screen-reader label.',
	importLine: "import { HlmSpinner } from '@forge-ui';",
	code: `import { Component } from '@angular/core';
import { HlmButton, HlmSpinner } from '@forge-ui';

@Component({
  selector: 'app-demo',
  imports: [HlmButton, HlmSpinner],
  template: \`
    <hlm-spinner class="text-2xl">Loading projects</hlm-spinner>

    <button hlmButton color="primary" disabled>
      <hlm-spinner class="text-pulsar-primary-background-text" />
      Deploying
    </button>
  \`,
})
export class Demo {}`,
	props: [
		{
			name: 'class',
			type: 'ClassValue',
			def: "''",
			desc: 'Merged with hlm(). Set font-size to size it and text colour to tint it.',
		},
		{ name: '<ng-content>', type: 'string', def: '—', desc: 'Rendered in an sr-only span as the accessible label.' },
	],
	dos: [
		'Give every spinner a projected label describing what is loading.',
		'Size it with the surrounding text scale rather than a fixed pixel width.',
		'Prefer a skeleton when you know the shape of the incoming content.',
	],
	donts: [
		"Don't show a spinner for operations under about 300ms — it reads as a flash.",
		"Don't use a spinner for determinate progress.",
		"Don't stack more than one spinner in a view.",
	],
	a11y: [
		'The host carries role="status", so the label is announced politely when it appears.',
		'The SVG itself is aria-hidden — only the projected label is read.',
		'The animation keeps running under prefers-reduced-motion at the same rate, with no flashing.',
	],
};

/** Sidebar sections, in order. Also drives the prev/next pager. */
export const DOC_GROUPS: DocGroup[] = [
	{ label: 'Getting started', items: [OVERVIEW_DOC] },
	{ label: 'Actions', items: [BUTTON_DOC] },
	{ label: 'Overlays', items: [DIALOG_DOC, SHEET_DOC, POPOVER_DOC, TOOLTIP_DOC] },
	{ label: 'Feedback', items: [SPINNER_DOC] },
];

/** Flattened reading order — `overview` first, then every component page. */
export const DOC_ORDER: ComponentDoc[] = DOC_GROUPS.flatMap((group) => group.items);

export function docById(id: string): ComponentDoc | undefined {
	return DOC_ORDER.find((doc) => doc.id === id);
}

/**
 * The overview's library index: every component the library intends to ship.
 * `route` is set only for the ones that have a page today — the rest are listed but inert.
 */
export interface LibraryEntry {
	name: string;
	shipped: boolean;
	route?: string;
}

const SHIPPED = ['button', 'dialog', 'popover', 'sheet', 'tooltip', 'sidebar', 'spinner'];

export const LIBRARY_INDEX: LibraryEntry[] = [
	'accordion',
	'alert',
	'avatar',
	'badge',
	'button',
	'card',
	'checkbox',
	'dialog',
	'dropdown',
	'input',
	'popover',
	'progress',
	'radio',
	'select',
	'sheet',
	'sidebar',
	'slider',
	'spinner',
	'switch',
	'table',
	'tabs',
	'tooltip',
].map((name) => ({
	name,
	shipped: SHIPPED.includes(name),
	route: docById(name) ? `/${name}` : undefined,
}));
