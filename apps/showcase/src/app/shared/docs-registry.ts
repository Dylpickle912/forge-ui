import { ComponentDoc, DocGroup } from './docs-model';
import { OVERVIEW_DOC } from '../getting-started/overview/overview.api';
import { BUTTON_DOC } from '../actions/button/button.api';
import { DIALOG_DOC } from '../overlays/dialog/dialog.api';
import { SHEET_DOC } from '../overlays/sheet/sheet.api';
import { POPOVER_DOC } from '../overlays/popover/popover.api';
import { TOOLTIP_DOC } from '../overlays/tooltip/tooltip.api';
import { SPINNER_DOC } from '../feedback/spinner/spinner.api';

/**
 * Navigation wiring for the showcase.
 *
 * Each feature owns its own docs under `<category>/<feature>/`: a `*.api.ts` holding the
 * {@link ComponentDoc}, one `*.example.ts` per live demo, and a `*.preview.ts` page that
 * composes them. This file only stitches those docs into the sidebar, the overview's library
 * index and the prev/next pager.
 *
 * Adding a feature means: create `<category>/<feature>/` with those three kinds of file,
 * import its doc below, add it to {@link DOC_GROUPS} and point a lazy route at its preview.
 */

export { OVERVIEW_DOC, BUTTON_DOC, DIALOG_DOC, SHEET_DOC, POPOVER_DOC, TOOLTIP_DOC, SPINNER_DOC };

/** Sidebar sections, in order — one per category directory. Also drives the prev/next pager. */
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
