import { ComponentDoc } from '../../shared/docs-model';

/**
 * API reference for Form Field. A scaffold: the lead and metadata are real, the usage snippet,
 * props, guidance and a11y notes get filled in when the element is built.
 */

export const FORM_FIELD_DOC: ComponentDoc = {
	id: 'form-field',
	title: 'Form Field',
	status: 'not-implemented',
	category: 'Forms',
	ticket: '86bc0kmzw',
	layers: { shell: true, core: true },
	lead: 'Binds a control to its label, description and validation messages, deriving aria-describedby and aria-invalid from the Angular form state.',
};
