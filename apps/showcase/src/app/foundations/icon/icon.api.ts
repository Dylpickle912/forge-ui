import { ComponentDoc } from '../../shared/docs-model';

/**
 * API reference for Icon. Shipped in the library but not written up yet — the usage
 * snippet, props, guidance and a11y notes are still to come.
 */

export const ICON_DOC: ComponentDoc = {
	id: 'icon',
	title: 'Icon',
	status: 'undocumented',
	category: 'Foundations',
	ticket: '86bc0kn1x',
	layers: { shell: true, core: false },
	lead: 'Renders a registered icon at the current font size. IconRegistryService takes the shipped Lucide and Phosphor sets or your own SVG literals.',
	importLine: "import { HlmIcon } from '@forge-ui';",
};
