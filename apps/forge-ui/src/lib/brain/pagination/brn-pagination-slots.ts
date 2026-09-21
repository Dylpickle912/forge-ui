/** A page number, or a gap standing in for the pages that were left out. */
export type BrnPaginationSlot = number | 'ellipsis';

/**
 * Work out which page numbers to show around the current one.
 *
 * Kept apart from the directive and free of Angular, so the arithmetic can be read — and
 * exercised — on its own. It is the only real logic in the component, and all of it is
 * off-by-one territory.
 *
 * The first and last pages are always present, because they are the two destinations a user
 * reaches for most. Everything between is a window around the current page.
 *
 * The gaps are then derived from what is missing rather than decided up front, which is what
 * keeps the one-page case honest: an ellipsis standing in for a single skipped page costs the
 * same width as the number and takes away somewhere to click, so wherever exactly one page
 * would be hidden it is shown instead. Writing this as `windowStart > 2` conditions gets that
 * wrong at the seams — the version that did produced `1 … 3 4 5 … 25`, where the first gap
 * hides nothing but page 2.
 */
export function paginationSlots(page: number, total: number, siblings: number): BrnPaginationSlot[] {
	if (total <= 0) return [];

	// first + last + current + two gaps + siblings either side
	const maxSlots = siblings * 2 + 5;
	if (total <= maxSlots) return Array.from({ length: total }, (_, i) => i + 1);

	const current = Math.min(Math.max(page, 1), total);

	// The window keeps a constant width, sliding rather than shrinking when it meets an end.
	// Letting it clamp instead would make the control narrower on the first and last pages,
	// so the numbers move under the pointer as you page through.
	const span = siblings * 2 + 1;
	let start = Math.max(current - siblings, 1);
	let end = start + span - 1;
	if (end > total) {
		end = total;
		start = Math.max(end - span + 1, 1);
	}

	const shown = new Set<number>([1, total]);
	for (let i = start; i <= end; i++) shown.add(i);

	const sorted = [...shown].sort((a, b) => a - b);
	const slots: BrnPaginationSlot[] = [];

	for (let i = 0; i < sorted.length; i++) {
		if (i > 0) {
			const gap = sorted[i] - sorted[i - 1];
			// A gap of exactly two means one page is missing: show it rather than eliding it.
			if (gap === 2) slots.push(sorted[i - 1] + 1);
			else if (gap > 2) slots.push('ellipsis');
		}
		slots.push(sorted[i]);
	}

	return slots;
}
