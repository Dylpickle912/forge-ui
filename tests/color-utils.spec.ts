import {
	hexToHsva,
	hexToRgba,
	hsvaToHex,
	hsvToRgb,
	rgbaToHex,
	rgbToHsv,
} from '../libs/ore/color-picker/src/lib/color-utils';

describe('hsvToRgb', () => {
	it('maps primary hues to pure channels', () => {
		expect(hsvToRgb(0, 1, 1)).toEqual({ r: 255, g: 0, b: 0 });
		expect(hsvToRgb(120, 1, 1)).toEqual({ r: 0, g: 255, b: 0 });
		expect(hsvToRgb(240, 1, 1)).toEqual({ r: 0, g: 0, b: 255 });
	});

	it('returns black at zero brightness and white at zero saturation', () => {
		expect(hsvToRgb(200, 0.5, 0)).toEqual({ r: 0, g: 0, b: 0 });
		expect(hsvToRgb(200, 0, 1)).toEqual({ r: 255, g: 255, b: 255 });
	});
});

describe('rgbToHsv', () => {
	it('is the inverse of hsvToRgb for saturated colors', () => {
		const { r, g, b } = hsvToRgb(210, 0.8, 0.6);
		const hsv = rgbToHsv(r, g, b);
		expect(hsv.h).toBeCloseTo(210, 0);
		expect(hsv.s).toBeCloseTo(0.8, 1);
		expect(hsv.v).toBeCloseTo(0.6, 1);
	});
});

describe('hex parsing and formatting', () => {
	it('formats 6-digit hex when opaque and 8-digit when translucent', () => {
		expect(rgbaToHex({ r: 59, g: 130, b: 246, a: 1 })).toBe('#3b82f6');
		expect(rgbaToHex({ r: 59, g: 130, b: 246, a: 0.5 })).toBe('#3b82f680');
	});

	it('parses shorthand and full hex, defaulting alpha to 1', () => {
		expect(hexToRgba('#fff')).toEqual({ r: 255, g: 255, b: 255, a: 1 });
		expect(hexToRgba('#3b82f6')).toEqual({ r: 59, g: 130, b: 246, a: 1 });
		expect(hexToRgba('#3b82f680')?.a).toBeCloseTo(0.5, 1);
	});

	it('returns null for invalid input', () => {
		expect(hexToRgba('nope')).toBeNull();
		expect(hexToRgba('#12')).toBeNull();
	});
});

describe('hsva <-> hex round trip', () => {
	it('round-trips a color through hex', () => {
		const hex = '#3b82f6';
		const hsva = hexToHsva(hex);
		expect(hsva).not.toBeNull();
		expect(hsvaToHex(hsva!)).toBe(hex);
	});
});
