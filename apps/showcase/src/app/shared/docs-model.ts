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
		dot: 'bg-pulsar-success-text',
		pill: 'border-pulsar-success-text text-pulsar-success-text',
		meaning: 'Built, documented and safe to depend on.',
	},
	new: {
		label: 'New',
		dot: 'bg-pulsar-primary',
		pill: 'border-pulsar-primary text-pulsar-primary-text',
		meaning: 'Recently landed — the API may still move.',
	},
	'in-progress': {
		label: 'In progress',
		dot: 'bg-pulsar-warning-text',
		pill: 'border-pulsar-warning-text text-pulsar-warning-text',
		meaning: 'Being built right now; partially usable.',
	},
	undocumented: {
		label: 'Undocumented',
		dot: 'bg-pulsar-info-text',
		pill: 'border-pulsar-info-text text-pulsar-info-text',
		meaning: 'Shipped in the library, but this page is still empty.',
	},
	'not-implemented': {
		label: 'Not implemented',
		dot: 'bg-pulsar-border-color-strong',
		pill: 'border-pulsar-border-color-default text-pulsar-text-color-subtle',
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
}

/** A sidebar section. */
export interface DocGroup {
	label: string;
	items: ComponentDoc[];
}
