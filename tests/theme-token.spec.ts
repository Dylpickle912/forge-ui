import { DEFAULT_FORGE_THEME, tokenToCssVar } from '../libs/ore/theme/src/lib/forge-theme';

describe('tokenToCssVar', () => {
	it('converts camelCase token keys to kebab-case css var names', () => {
		expect(tokenToCssVar('background')).toBe('background');
		expect(tokenToCssVar('primaryForeground')).toBe('primary-foreground');
		expect(tokenToCssVar('sidebarPrimaryForeground')).toBe('sidebar-primary-foreground');
	});
});

describe('DEFAULT_FORGE_THEME', () => {
	it('defines the same token keys for light and dark', () => {
		expect(Object.keys(DEFAULT_FORGE_THEME.dark).sort()).toEqual(Object.keys(DEFAULT_FORGE_THEME.light).sort());
	});

	it('includes the new success/warning/info tokens', () => {
		for (const key of ['success', 'warning', 'info'] as const) {
			expect(DEFAULT_FORGE_THEME.light[key]).toBeTruthy();
			expect(DEFAULT_FORGE_THEME.dark[key]).toBeTruthy();
		}
	});
});
