/** Basic, non-DOM unit testing for Forge UI helpers/utilities. */
module.exports = {
	testEnvironment: 'node',
	roots: ['<rootDir>/tests'],
	moduleFileExtensions: ['ts', 'js', 'json'],
	transform: {
		'^.+\\.ts$': [
			'ts-jest',
			{ tsconfig: '<rootDir>/tsconfig.spec.json', isolatedModules: true },
		],
	},
};
