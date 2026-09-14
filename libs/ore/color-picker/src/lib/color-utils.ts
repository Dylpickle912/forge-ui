/**
 * Pure colour-math helpers for the color picker. HSVA model:
 *  - `h` hue in [0, 360)
 *  - `s` saturation in [0, 1]
 *  - `v` value/brightness in [0, 1]
 *  - `a` alpha in [0, 1]
 * RGBA channels are integers in [0, 255] except alpha in [0, 1].
 */
export interface Rgba {
	r: number;
	g: number;
	b: number;
	a: number;
}

export interface Hsva {
	h: number;
	s: number;
	v: number;
	a: number;
}

export function clamp(value: number, min: number, max: number): number {
	return Math.min(max, Math.max(min, value));
}

export function hsvToRgb(h: number, s: number, v: number): { r: number; g: number; b: number } {
	h = ((h % 360) + 360) % 360;
	s = clamp(s, 0, 1);
	v = clamp(v, 0, 1);

	const c = v * s;
	const x = c * (1 - Math.abs(((h / 60) % 2) - 1));
	const m = v - c;

	let r = 0;
	let g = 0;
	let b = 0;
	if (h < 60) [r, g, b] = [c, x, 0];
	else if (h < 120) [r, g, b] = [x, c, 0];
	else if (h < 180) [r, g, b] = [0, c, x];
	else if (h < 240) [r, g, b] = [0, x, c];
	else if (h < 300) [r, g, b] = [x, 0, c];
	else [r, g, b] = [c, 0, x];

	return {
		r: Math.round((r + m) * 255),
		g: Math.round((g + m) * 255),
		b: Math.round((b + m) * 255),
	};
}

export function rgbToHsv(r: number, g: number, b: number): { h: number; s: number; v: number } {
	r /= 255;
	g /= 255;
	b /= 255;

	const max = Math.max(r, g, b);
	const min = Math.min(r, g, b);
	const delta = max - min;

	let h = 0;
	if (delta !== 0) {
		if (max === r) h = 60 * (((g - b) / delta) % 6);
		else if (max === g) h = 60 * ((b - r) / delta + 2);
		else h = 60 * ((r - g) / delta + 4);
	}
	if (h < 0) h += 360;

	const s = max === 0 ? 0 : delta / max;
	return { h, s, v: max };
}

function channelToHex(value: number): string {
	return clamp(Math.round(value), 0, 255).toString(16).padStart(2, '0');
}

/** Serialize RGBA to a hex string. Emits 8 digits when alpha < 1, otherwise 6. */
export function rgbaToHex({ r, g, b, a }: Rgba): string {
	const base = `#${channelToHex(r)}${channelToHex(g)}${channelToHex(b)}`;
	if (a >= 1) return base;
	return `${base}${channelToHex(a * 255)}`;
}

/** Parse a #rgb / #rgba / #rrggbb / #rrggbbaa hex string. Returns null when invalid. */
export function hexToRgba(hex: string): Rgba | null {
	const match = /^#?([0-9a-f]{3,8})$/i.exec(hex.trim());
	if (!match) return null;

	let value = match[1];
	if (value.length === 3 || value.length === 4) {
		value = value
			.split('')
			.map((c) => c + c)
			.join('');
	}
	if (value.length !== 6 && value.length !== 8) return null;

	const r = parseInt(value.slice(0, 2), 16);
	const g = parseInt(value.slice(2, 4), 16);
	const b = parseInt(value.slice(4, 6), 16);
	const a = value.length === 8 ? parseInt(value.slice(6, 8), 16) / 255 : 1;
	return { r, g, b, a };
}

export function hsvaToHex({ h, s, v, a }: Hsva): string {
	const { r, g, b } = hsvToRgb(h, s, v);
	return rgbaToHex({ r, g, b, a });
}

export function hexToHsva(hex: string): Hsva | null {
	const rgba = hexToRgba(hex);
	if (!rgba) return null;
	const { h, s, v } = rgbToHsv(rgba.r, rgba.g, rgba.b);
	return { h, s, v, a: rgba.a };
}

export function hsvaToRgbaString({ h, s, v, a }: Hsva): string {
	const { r, g, b } = hsvToRgb(h, s, v);
	return `rgba(${r}, ${g}, ${b}, ${Number(a.toFixed(2))})`;
}

/** Pick black or white for a readable thumb/text colour on top of the given colour. */
export function contrastColor(h: number, s: number, v: number): string {
	const { r, g, b } = hsvToRgb(h, s, v);
	// Perceived luminance (ITU-R BT.601).
	const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
	return luminance > 0.55 ? '#000000' : '#ffffff';
}
