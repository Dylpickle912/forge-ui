import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { lucideMoon, lucideSun } from '@ng-icons/lucide';
import { FrgButton } from '@forge-ui/frg/button';
import { ThemeService } from '@forge-ui/ore/theme';
import { NAV } from './app.routes';

@Component({
	selector: 'app-root',
	imports: [RouterOutlet, RouterLink, RouterLinkActive, FrgButton, NgIcon],
	providers: [provideIcons({ lucideSun, lucideMoon })],
	changeDetection: ChangeDetectionStrategy.OnPush,
	template: `
		<div class="flex min-h-screen">
			<aside class="sticky top-0 hidden h-screen w-60 shrink-0 flex-col border-r bg-sidebar text-sidebar-foreground md:flex">
				<div class="flex h-14 items-center gap-2 border-b px-5 font-semibold">
					<span class="inline-block size-5 rounded bg-primary"></span>
					Forge UI
				</div>
				<nav class="flex flex-col gap-0.5 p-3">
					@for (item of nav; track item.path) {
						<a
							[routerLink]="['/', item.path]"
							routerLinkActive="bg-sidebar-accent text-sidebar-accent-foreground"
							[routerLinkActiveOptions]="{ exact: item.path === '' }"
							class="rounded-md px-3 py-2 text-sm hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
						>
							{{ item.title }}
						</a>
					}
				</nav>
			</aside>

			<div class="flex min-w-0 flex-1 flex-col">
				<header class="sticky top-0 z-10 flex h-14 items-center justify-end gap-3 border-b bg-background/80 px-6 backdrop-blur">
					<label class="text-sm text-muted-foreground" for="theme-select">Theme</label>
					<select
						id="theme-select"
						class="h-9 rounded-md border border-input bg-transparent px-2 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring"
						[value]="theme.activeTheme()"
						(change)="onThemeChange($event)"
					>
						@for (name of theme.themes(); track name) {
							<option [value]="name">{{ name }}</option>
						}
					</select>
					<button frgBtn variant="ghost" size="icon-sm" (click)="theme.toggle()" aria-label="Toggle dark mode">
						@if (theme.mode() === 'dark') {
							<ng-icon name="lucideSun" />
						} @else {
							<ng-icon name="lucideMoon" />
						}
					</button>
				</header>

				<main class="flex-1">
					<router-outlet />
				</main>
			</div>
		</div>
	`,
})
export class App {
	protected readonly theme = inject(ThemeService);
	protected readonly nav = NAV;

	protected onThemeChange(event: Event): void {
		this.theme.setTheme((event.target as HTMLSelectElement).value);
	}
}
