import { computed, Signal, untracked } from '@angular/core';

export function computedPrevious<T>(computation: Signal<T>): Signal<T> {
	let current = null as T;
	let previous = untracked(() => computation());

	return computed(() => {
		current = computation();
		const result = previous;
		previous = current;
		return result;
	});
}
