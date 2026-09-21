const DEFAULT_ROOT_FONT_SIZE_PX = 16;

export function resolveCssLengthPx(value: string | number | null | undefined, el: HTMLElement | null, view: Window | null): number | null {
	if (typeof value === 'number') return Number.isFinite(value) ? value : null;
	if (value === null || value === undefined) return null;
	const raw = value.trim().toLowerCase();
	if (!raw) return null;

	if (/^-?\d*\.?\d+$/.test(raw)) {
		const bare = Number.parseFloat(raw);
		return Number.isFinite(bare) ? bare : null;
	}

	const match = /^(-?\d*\.?\d+)(px|rem|em|%|vw)$/.exec(raw);
	if (!match) return null;

	const amount = Number.parseFloat(match[1]);
	if (!Number.isFinite(amount)) return null;
	const unit = match[2];

	if (unit === 'px') return amount;
	if (!view) return null;

	if (unit === 'rem') {
		const rootSize = Number.parseFloat(view.getComputedStyle(view.document.documentElement).fontSize) || DEFAULT_ROOT_FONT_SIZE_PX;
		return amount * rootSize;
	}

	if (unit === 'em') {
		if (!el) return null;
		const elementSize = Number.parseFloat(view.getComputedStyle(el).fontSize) || DEFAULT_ROOT_FONT_SIZE_PX;
		return amount * elementSize;
	}

	return (amount * view.innerWidth) / 100;
}
