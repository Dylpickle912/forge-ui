import { numberAttribute } from '@angular/core';

export function numberOrUndefinedAttribute(value: unknown): number | undefined {
	if (value === undefined || value === null || value === '') return undefined;
	return numberAttribute(value);
}
