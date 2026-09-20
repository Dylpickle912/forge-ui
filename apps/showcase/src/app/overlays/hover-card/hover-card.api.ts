import { ComponentDoc } from '../../shared/docs-model';

/**
 * API reference for Hover Card. A scaffold: the lead and metadata are real, the usage snippet,
 * props, guidance and a11y notes get filled in when the element is built.
 */

export const HOVER_CARD_DOC: ComponentDoc = {
	id: 'hover-card',
	title: 'Hover Card',
	status: 'not-implemented',
	category: 'Overlays',
	ticket: '86bc0kn1a',
	layers: { shell: true, core: true },
	lead: 'A rich preview that opens on hover and focus after a delay. Popover positioning with tooltip triggering, for previewing what a link points at.',
};
