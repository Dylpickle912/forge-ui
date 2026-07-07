import { serializeValue, stringifyAsLabel } from '../libs/ore/core/src/helpers/resolve-value-label';

describe('serializeValue', () => {
	it('passes strings through unchanged', () => {
		expect(serializeValue('hi')).toBe('hi');
	});

	it('returns an empty string for null/undefined', () => {
		expect(serializeValue(null)).toBe('');
		expect(serializeValue(undefined)).toBe('');
	});

	it('JSON-stringifies objects', () => {
		expect(serializeValue({ a: 1 })).toBe('{"a":1}');
	});
});

describe('stringifyAsLabel', () => {
	it('uses the provided label mapper when given', () => {
		expect(stringifyAsLabel({ x: 1 }, () => 'Mapped')).toBe('Mapped');
	});

	it('prefers a label field on the item', () => {
		expect(stringifyAsLabel({ label: 'Name', value: 2 })).toBe('Name');
	});

	it('falls back to the value field', () => {
		expect(stringifyAsLabel({ value: 5 })).toBe('5');
	});
});
