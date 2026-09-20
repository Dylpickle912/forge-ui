import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { NavigationEnd, Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { filter, map } from 'rxjs';
import {
	ForgeThemeService,
	HlmSidebar,
	HlmSidebarContent,
	HlmSidebarGroup,
	HlmSidebarGroupLabel,
	HlmSidebarGroupHeader,
	HlmSidebarMenu,
	HlmSidebarMenuButton,
	HlmSidebarMenuItem,
	HlmSidebarWrapper,
	HlmButton,
	provideShlSidebarConfig,
} from '@forge-ui';
import { DOC_GROUPS } from './shared/docs-registry';
import { ACCENTS, ShowcasePreferences } from './shared/showcase-preferences.service';

@Component({
	selector: 'app-root',
	imports: [
		RouterOutlet,
		RouterLink,
		RouterLinkActive,
		HlmSidebarWrapper,
		HlmSidebar,
		HlmSidebarContent,
		HlmSidebarGroup,
		HlmSidebarGroupHeader,
		HlmSidebarGroupLabel,
		HlmSidebarMenu,
		HlmSidebarMenuItem,
		HlmSidebarMenuButton,
		HlmButton,
	],
	changeDetection: ChangeDetectionStrategy.OnPush,
	host: { class: 'flex flex-col w-full h-full' },
	providers: [
		provideShlSidebarConfig({
			sidebarStorageKey: 'app-sidebar',
			sidebarWidth: '252px',
		}),
	],
	template: `
		<div hlmSidebarWrapper>
			<hlm-sidebar collapsible="none" class="shrink-0 border-r border-pulsar-border-color-subtle">
				<hlm-sidebar-header
					class="flex-row items-center gap-2.5 border-b border-pulsar-border-color-subtle px-4 py-4"
				>
					<div class="size-[22px] shrink-0 rounded-pulsar-default bg-pulsar-primary"></div>
					<div class="flex flex-col leading-tight">
						<span class="text-[13px] font-bold tracking-[0.14em] text-pulsar-text-color-strong">FORGE UI</span>
						<span class="font-mono text-[11px] text-pulsar-text-color-subtle">v0.1.0 · Angular 21</span>
					</div>
				</hlm-sidebar-header>

				<div class="px-3 pt-3 pb-1">
					<input
						type="search"
						placeholder="Search components"
						aria-label="Search components"
						[value]="query()"
						(input)="onQuery($event)"
						class="h-8 w-full rounded-pulsar-default border border-pulsar-border-color-subtle bg-pulsar-background-color-default px-2.5 text-[13px] text-pulsar-text-color-default outline-none placeholder:text-pulsar-text-color-subtle focus-visible:border-pulsar-primary-border-color-default focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-pulsar-primary"
					/>
				</div>

				<hlm-sidebar-content class="gap-4">
					@for (group of filteredGroups(); track group.label) {
						<div hlmSidebarGroup class="p-0">
							<div hlmSidebarGroupLabel class="tracking-[0.1em] uppercase">{{ group.label }}</div>
							<ul hlmSidebarMenu>
								@for (item of group.items; track item.id) {
									<li hlmSidebarMenuItem>
										<a
											hlmSidebarMenuButton
											[routerLink]="'/' + item.id"
											routerLinkActive
											#link="routerLinkActive"
											[isActive]="link.isActive"
											class="justify-between"
										>
											<span>{{ item.title }}</span>
											@if (item.status === 'spec') {
												<span
													class="rounded-pulsar-default border border-pulsar-border-color-subtle px-1 font-mono text-[10px] text-pulsar-text-color-subtle"
													>spec</span
												>
											}
										</a>
									</li>
								}
							</ul>
						</div>
					} @empty {
						<p class="px-2 text-[13px] text-pulsar-text-color-subtle">No components match “{{ query() }}”.</p>
					}
				</hlm-sidebar-content>
			</hlm-sidebar>

			<main class="flex min-w-0 flex-1 flex-col overflow-auto">
				<header
					class="sticky top-0 z-30 flex flex-wrap items-center justify-between gap-3 border-b border-pulsar-border-color-subtle bg-pulsar-background-color-default px-6 py-2.5"
				>
					<div class="font-mono text-xs text-pulsar-text-color-subtle">forge-ui / {{ crumb() }}</div>
					<div class="flex items-center gap-2">
						<div
							class="flex items-center gap-1 rounded-pulsar-default border border-pulsar-border-color-subtle p-[3px]"
						>
							@for (swatch of accents; track swatch.hex) {
								<button
									type="button"
									[title]="swatch.name"
									[attr.aria-label]="'Accent: ' + swatch.name"
									[attr.aria-pressed]="preferences.accent() === swatch.hex"
									(click)="preferences.setAccent(swatch.hex)"
									[style.background]="swatch.hex"
									[class]="swatchClass(swatch.hex)"
								></button>
							}
						</div>
						<button hlmButton appearance="outline" size="sm" type="button" (click)="preferences.toggleDirection()">
							{{ preferences.isRtl() ? 'RTL' : 'LTR' }}
						</button>
						<button hlmButton appearance="outline" size="sm" type="button" (click)="theme.toggleMode()">
							{{ theme.mode() === 'dark' ? 'Dark' : 'Light' }}
						</button>
					</div>
				</header>

				<router-outlet />
			</main>
		</div>
	`,
})
export class App {
	protected readonly theme = inject(ForgeThemeService);
	protected readonly preferences = inject(ShowcasePreferences);

	private readonly router = inject(Router);

	protected readonly accents = ACCENTS;
	protected readonly query = signal('');

	/** Current route segment, shown in the header breadcrumb. */
	private readonly url = toSignal(
		this.router.events.pipe(
			filter((event): event is NavigationEnd => event instanceof NavigationEnd),
			map((event) => event.urlAfterRedirects),
		),
		{ initialValue: this.router.url },
	);
	protected readonly crumb = computed(() => this.url().split('?')[0].replace(/^\//, '') || 'overview');

	protected readonly filteredGroups = computed(() => {
		const q = this.query().trim().toLowerCase();
		if (!q) return DOC_GROUPS;

		return DOC_GROUPS.map((group) => ({
			label: group.label,
			items: group.items.filter((item) => item.title.toLowerCase().includes(q)),
		})).filter((group) => group.items.length > 0);
	});

	protected onQuery(event: Event): void {
		this.query.set((event.target as HTMLInputElement).value);
	}

	protected swatchClass(hex: string): string {
		return [
			'size-[18px] cursor-pointer rounded-pulsar-default border outline-offset-1',
			this.preferences.accent() === hex
				? 'border-pulsar-text-color-strong outline outline-1 outline-pulsar-text-color-strong'
				: 'border-transparent',
		].join(' ');
	}
}
