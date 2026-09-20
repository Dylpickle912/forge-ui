import { ComponentDoc } from '../../shared/docs-model';

/**
 * API reference for Accordion. A scaffold: the lead and metadata are real, the usage snippet,
 * props, guidance and a11y notes get filled in when the element is built.
 */

export const ACCORDION_DOC: ComponentDoc = {
	id: 'accordion',
	title: 'Accordion',
	status: 'not-implemented',
	category: 'Disclosure',
	ticket: '86bc0kmej',
	layers: { shell: true, core: true },
	lead: 'Vertically stacked sections that expand one at a time, or many at once. The headless layer owns the open state, roving focus and the heading/region ARIA pairing.',
};
