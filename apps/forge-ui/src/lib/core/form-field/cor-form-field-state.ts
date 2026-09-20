import { InjectionToken, Signal } from '@angular/core';

/**
 * What a form field publishes to the control inside it.
 *
 * The control, not the field, owns its own `aria-invalid` and `aria-describedby`. If both
 * wrote them, Angular's host bindings and the field's effect would each clobber the other and
 * the winner would depend on which ran last — which is exactly the flake this token removes.
 */
export interface CorFormFieldState {
	/** True while the field is showing a validation message. */
	readonly invalid: Signal<boolean>;
	/** The id of the element describing the control, or null when there is nothing to point at. */
	readonly describedBy: Signal<string | null>;
}

export const COR_FORM_FIELD_STATE = new InjectionToken<CorFormFieldState>('CorFormFieldState');
