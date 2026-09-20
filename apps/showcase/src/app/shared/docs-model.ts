/** Status badge shown next to a page title, mirroring the design's `shipped` / `spec` pill. */
export type DocStatus = 'shipped' | 'spec';

/** One row of the API reference table. */
export interface DocProp {
	name: string;
	type: string;
	def: string;
	desc: string;
}

/**
 * Everything the shared `<docs-page>` shell needs to render a component page.
 * A page component only supplies this object plus its live demos as projected content.
 */
export interface ComponentDoc {
	/** Route segment and sidebar id. */
	id: string;
	title: string;
	status: DocStatus;
	lead: string;
	/** Shell-layer import shown as a chip under the lead. */
	importLine?: string;
	/** Engine-layer import shown as a muted chip next to it. */
	engineLine?: string;
	/** Snippet rendered in the Usage section, with a copy button. */
	code: string;
	props: DocProp[];
	dos: string[];
	donts: string[];
	a11y: string[];
}

/** A sidebar section. */
export interface DocGroup {
	label: string;
	items: ComponentDoc[];
}
