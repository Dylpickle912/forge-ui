/**
 * Where an element is in its lifecycle. Drives the badge on a page header, the pill in the
 * sidebar and the legend/filter above it — the showcase doubles as the progress board for the
 * library, so every element gets a page the moment it is planned.
 */
export type DocStatus = 'stable' | 'new' | 'in-progress' | 'undocumented' | 'not-implemented';

/** Presentation for one {@link DocStatus}: what to call it and how to colour it. */
export interface DocStatusMeta {
	label: string;
	/** Tailwind classes for the dot shown in the sidebar and legend. */
	dot: string;
	/** Tailwind classes for the outlined pill shown next to a page title. */
	pill: string;
	/** Legend copy — what the status actually means. */
	meaning: string;
}

/** Declaration order is the order the legend renders in: most done to least. */
export const DOC_STATUS_META: Record<DocStatus, DocStatusMeta> = {
	stable: {
		label: 'Stable',
		dot: 'bg-forge-success-text',
		pill: 'border-forge-success-text text-forge-success-text',
		meaning: 'Built, documented and safe to depend on.',
	},
	new: {
		label: 'New',
		dot: 'bg-forge-primary',
		pill: 'border-forge-primary text-forge-primary-text',
		meaning: 'Recently landed — the API may still move.',
	},
	'in-progress': {
		label: 'In progress',
		dot: 'bg-forge-warning-text',
		pill: 'border-forge-warning-text text-forge-warning-text',
		meaning: 'Being built right now; partially usable.',
	},
	undocumented: {
		label: 'Undocumented',
		dot: 'bg-forge-info-text',
		pill: 'border-forge-info-text text-forge-info-text',
		meaning: 'Shipped in the library, but this page is still empty.',
	},
	'not-implemented': {
		label: 'Not implemented',
		dot: 'bg-forge-border-color-strong',
		pill: 'border-forge-border-color-default text-forge-text-color-subtle',
		meaning: 'Planned only — the directories exist, the code does not.',
	},
};

/** Every status, in legend order. */
export const DOC_STATUSES = Object.keys(DOC_STATUS_META) as DocStatus[];

/** One row of the API reference table. */
export interface DocProp {
	name: string;
	type: string;
	def: string;
	desc: string;
}

/**
 * Everything the shared `<docs-page>` shell needs to render an element page.
 *
 * Only `id`, `title`, `status` and `lead` are required: a planned element ships a page with
 * just those, and the shell renders a placeholder in place of the sections it has no content
 * for. A page component supplies this object plus its live examples as projected content.
 */
export interface ComponentDoc {
	/** Route segment and sidebar id. */
	id: string;
	title: string;
	status: DocStatus;
	lead: string;
	/** Category directory this element lives in — also its sidebar group. */
	category?: string;
	/** ClickUp task tracking this element. */
	ticket?: string;
	/** Which layers this element is planned to have. Shell-only elements have no `Brn*` primitive. */
	layers?: { helm: boolean; brain: boolean };
	/** Helm-layer import shown as a chip under the lead. */
	importLine?: string;
	/** Brain-layer import shown as a muted chip next to it. */
	brainLine?: string;
	/** Snippet rendered in the Usage section, with a copy button. */
	code?: string;
	props?: DocProp[];
	dos?: string[];
	donts?: string[];
	a11y?: string[];
	/** The keyboard contract, one "keys — what they do" line each. */
	keyboard?: string[];
	/** Anything a reader coming back to this page needs to know, such as a breaking change. */
	notes?: string[];
}

/** A sidebar section. */
export interface DocGroup {
	label: string;
	items: ComponentDoc[];
}
