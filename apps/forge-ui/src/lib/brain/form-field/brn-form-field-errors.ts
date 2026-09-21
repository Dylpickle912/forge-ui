import { inject, InjectionToken, ValueProvider } from '@angular/core';
import { ValidationErrors } from '@angular/forms';

/** Turns one failed validator into the sentence a user should read. */
export type BrnErrorMessage = (error: unknown) => string;

/** Keyed by the validator name Angular puts in `ValidationErrors`. */
export type BrnErrorMessages = Record<string, string | BrnErrorMessage>;

/**
 * The messages every form field falls back to. Override them for an app — or for a subtree —
 * with {@link provideBrnFormFieldErrors}, and pass `errorMessages` on a single field when only
 * that one needs different wording.
 */
export const DEFAULT_ERROR_MESSAGES: BrnErrorMessages = {
	required: 'This field is required.',
	email: 'Enter a valid email address.',
	minlength: (e) => `Use at least ${(e as { requiredLength: number }).requiredLength} characters.`,
	maxlength: (e) => `Use at most ${(e as { requiredLength: number }).requiredLength} characters.`,
	min: (e) => `Enter ${(e as { min: number }).min} or more.`,
	max: (e) => `Enter ${(e as { max: number }).max} or less.`,
	pattern: 'That format is not accepted.',
};

const BrnFormFieldErrorsToken = new InjectionToken<BrnErrorMessages>('BrnFormFieldErrors');

export function provideBrnFormFieldErrors(messages: BrnErrorMessages): ValueProvider {
	return {
		provide: BrnFormFieldErrorsToken,
		useValue: { ...DEFAULT_ERROR_MESSAGES, ...messages },
	};
}

export function injectBrnFormFieldErrors(): BrnErrorMessages {
	return inject(BrnFormFieldErrorsToken, { optional: true }) ?? DEFAULT_ERROR_MESSAGES;
}

/**
 * Resolve the first failed validator to a message.
 *
 * First wins rather than all: a control that is both empty and too short has one problem to
 * fix, and listing two makes the user think there are two.
 */
export function resolveErrorMessage(
	errors: ValidationErrors | null | undefined,
	messages: BrnErrorMessages,
): string | null {
	if (!errors) return null;

	for (const [key, value] of Object.entries(errors)) {
		const message = messages[key];
		if (!message) continue;
		return typeof message === 'function' ? message(value) : message;
	}

	// An unknown validator is still a real failure, so say something rather than nothing.
	const first = Object.keys(errors)[0];
	return first ? `This value is not valid (${first}).` : null;
}
