import { cssClassesToArray } from '../libs/ore/core/src/helpers/css-classes-to-array';

describe('cssClassesToArray', () => {
	it('splits a space-delimited string into classes', () => {
		expect(cssClassesToArray('a b  c')).toEqual(['a', 'b', 'c']);
	});

	it('flattens an array of class strings', () => {
		expect(cssClassesToArray(['a b', 'c'])).toEqual(['a', 'b', 'c']);
	});

	it('falls back to the default class when nullish', () => {
		expect(cssClassesToArray(null, 'x')).toEqual(['x']);
	});

	it('returns an empty array for undefined with no default', () => {
		expect(cssClassesToArray(undefined)).toEqual([]);
	});
});
