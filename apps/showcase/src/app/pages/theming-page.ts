import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { FrgButton } from '@forge-ui/frg/button';
import { ThemeService } from '@forge-ui/ore/theme';
import { type ApiRow, DOCS_IMPORTS } from '../shared/docs';

@Component({
	selector: 'app-theming-page',
	imports: [DOCS_IMPORTS, FrgButton],
	changeDetection: ChangeDetectionStrategy.OnPush,
	template: `
		<docs-page
			title="Theming"
			lead="A full token schema for :root and .dark, plus a ThemeService that registers injectable custom themes."
		>
			<docs-section heading="Switch theme & mode">
				<docs-example caption="ThemeService.setTheme(name) / toggle() write CSS variables at runtime" [code]="code">
					@for (name of theme.themes(); track name) {
						<button
							frgBtn
							[variant]="theme.activeTheme() === name ? 'flat' : 'outline'"
							(click)="theme.setTheme(name)"
						>
							{{ name }}
						</button>
					}
					<button frgBtn variant="ghost" (click)="theme.toggle()">Toggle {{ theme.mode() }}</button>
				</docs-example>
			</docs-section>

			<docs-section heading="Token swatches">
				<div class="grid grid-cols-2 gap-3 sm:grid-cols-3">
					@for (token of swatches; track token.var) {
						<div class="flex items-center gap-3 rounded-lg border p-3">
							<span class="size-8 shrink-0 rounded-md border" [style.background]="'var(' + token.var + ')'"></span>
							<div class="min-w-0">
								<div class="truncate text-sm font-medium">{{ token.label }}</div>
								<div class="truncate font-mono text-xs text-muted-foreground">{{ token.var }}</div>
							</div>
						</div>
					}
				</div>
			</docs-section>

			<docs-section heading="API">
				<docs-api-table [rows]="api" />
			</docs-section>
		</docs-page>
	`,
})
export class ThemingPage {
	protected readonly theme = inject(ThemeService);

	protected readonly swatches = [
		{ label: 'Background', var: '--background' },
		{ label: 'Foreground', var: '--foreground' },
		{ label: 'Primary', var: '--primary' },
		{ label: 'Secondary', var: '--secondary' },
		{ label: 'Accent', var: '--accent' },
		{ label: 'Muted', var: '--muted' },
		{ label: 'Success', var: '--success' },
		{ label: 'Warning', var: '--warning' },
		{ label: 'Info', var: '--info' },
		{ label: 'Destructive', var: '--destructive' },
		{ label: 'Border', var: '--border' },
		{ label: 'Ring', var: '--ring' },
	];

	protected readonly code = `const theme = inject(ThemeService);
theme.registerTheme(oceanTheme); // typed ForgeThemeTokens
theme.setTheme('ocean');
theme.toggle(); // light <-> dark`;

	protected readonly api: ApiRow[] = [
		{ name: 'registerTheme(theme)', type: 'method', description: 'Register a ForgeTheme (light + dark token sets).' },
		{ name: 'setTheme(name, mode?)', type: 'method', description: 'Activate a registered theme.' },
		{ name: 'toggle() / setMode(mode)', type: 'method', description: 'Switch light/dark.' },
		{ name: 'provideForgeThemes({ themes })', type: 'provider', description: 'Register + activate themes at bootstrap.' },
	];
}
