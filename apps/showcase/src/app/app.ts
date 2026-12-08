import { ChangeDetectionStrategy, Component, computed, inject, signal, viewChild } from '@angular/core';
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
	provideHlmSidebarConfig, HlmIcon
} from '@forge-ui';
import { DOC_STATUS_META, DOC_STATUSES, DocStatus } from './shared/docs-model';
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
		HlmIcon
	],
	changeDetection: ChangeDetectionStrategy.OnPush,
	host: { class: 'flex flex-col w-full h-full' },
	providers: [
		provideHlmSidebarConfig({
			sidebarStorageKey: 'app-sidebar',
			sidebarWidth: '252px',
			overlayDistanceFromTop: '52.8px',
		}),
	],
	template: `
		<div hlmSidebarWrapper>
			<hlm-sidebar variant="sidebar" variantMobile="floating" class="shrink-0 border-r border-forge-border-color-subtle" #sidebarRef>
				<hlm-sidebar-header class="flex-row items-center gap-2.5 border-b border-forge-border-color-subtle px-4 py-4">
					<div class="size-[22px] shrink-0 rounded-forge-default bg-forge-primary"></div>
					<div class="flex flex-col leading-tight">
						<span class="text-[13px] font-bold tracking-[0.14em] text-forge-text-color-strong">FORGE UI</span>
						<span class="font-mono text-[11px] text-forge-text-color-subtle">v0.1.0 · Angular 21</span>
					</div>
				</hlm-sidebar-header>

				<div class="px-3 pt-3 pb-1">
					<input
						type="search"
						placeholder="Search components"
						aria-label="Search components"
						[value]="query()"
						(input)="onQuery($event)"
						class="h-8 w-full rounded-forge-default border border-forge-border-color-subtle bg-forge-background-color-default px-2.5 text-[13px] text-forge-text-color-default outline-none placeholder:text-forge-text-color-subtle focus-visible:border-forge-primary-border-color-default focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-forge-primary"
					/>
					<div class="mt-2 flex flex-wrap gap-1">
						@for (chip of statusChips(); track chip.status) {
							<button
								type="button"
								[attr.aria-pressed]="chip.on"
								[title]="chip.meta.meaning"
								(click)="toggleStatus(chip.status)"
								[class]="chipClass(chip.on)"
							>
								<span class="size-1.5 shrink-0 rounded-full" [class]="chip.meta.dot"></span>
								<span>{{ chip.meta.label }}</span>
								<span class="font-mono opacity-60">{{ chip.count }}</span>
							</button>
						}
					</div>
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
											<span class="truncate">{{ item.title }}</span>
											<span
												class="size-1.5 shrink-0 rounded-full"
												[class]="statusMeta[item.status].dot"
												[title]="statusMeta[item.status].label"
											></span>
										</a>
									</li>
								}
							</ul>
						</div>
					} @empty {
						<p class="px-2 text-[13px] text-forge-text-color-subtle">
							Nothing matches the current search and filters.
						</p>
					}
				</hlm-sidebar-content>
			</hlm-sidebar>

			<main class="flex min-w-0 flex-1 flex-col overflow-auto">
				<header
					class="sticky top-0 z-30 flex flex-wrap items-center justify-between gap-3 border-b border-forge-border-color-subtle bg-forge-background-color-default px-6 py-2.5"
				>
					<div class="flex flex-1 gap-2 items-center">
						<button hlmButton size="icon" (click)="toggleSidebar()">
							<hlm-icon name="panel-left" />
						</button>
						<div class="font-mono text-xs text-forge-text-color-subtle">forge-ui / {{ crumb() }}</div>
					</div>
					<div class="flex items-center gap-2">
						<div
							class="flex items-center gap-1 rounded-forge-default border border-forge-border-color-subtle p-[3px]"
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

	protected readonly sidebar = viewChild.required('sidebarRef', {
		read: HlmSidebar
	});

	protected readonly accents = ACCENTS;
	protected readonly query = signal('');
	protected readonly statusMeta = DOC_STATUS_META;

	/** Empty means "no filter" — every status shows. */
	private readonly activeStatuses = signal<ReadonlySet<DocStatus>>(new Set());

	/** Current route segment, shown in the header breadcrumb. */
	private readonly url = toSignal(
		this.router.events.pipe(
			filter((event): event is NavigationEnd => event instanceof NavigationEnd),
			map((event) => event.urlAfterRedirects),
		),
		{ initialValue: this.router.url },
	);
	protected readonly crumb = computed(() => this.url().split('?')[0].replace(/^\//, '') || 'overview');

	/** One chip per status, with how many elements currently sit at it. */
	protected readonly statusChips = computed(() => {
		const active = this.activeStatuses();
		const counts = new Map<DocStatus, number>();
		for (const group of DOC_GROUPS) {
			for (const item of group.items) {
				counts.set(item.status, (counts.get(item.status) ?? 0) + 1);
			}
		}
		return DOC_STATUSES.filter((status) => counts.has(status)).map((status) => ({
			status,
			meta: DOC_STATUS_META[status],
			count: counts.get(status) ?? 0,
			on: active.has(status),
		}));
	});

	protected readonly filteredGroups = computed(() => {
		const q = this.query().trim().toLowerCase();
		const statuses = this.activeStatuses();
		if (!q && statuses.size === 0) return DOC_GROUPS;

		return DOC_GROUPS.map((group) => ({
			label: group.label,
			items: group.items.filter(
				(item) =>
					(!q || item.title.toLowerCase().includes(q) || item.id.includes(q)) &&
					(statuses.size === 0 || statuses.has(item.status)),
			),
		})).filter((group) => group.items.length > 0);
	});

	protected onQuery(event: Event): void {
		this.query.set((event.target as HTMLInputElement).value);
	}

	protected toggleStatus(status: DocStatus): void {
		this.activeStatuses.update((current) => {
			const next = new Set(current);
			if (!next.delete(status)) next.add(status);
			return next;
		});
	}

	protected chipClass(on: boolean): string {
		return [
			'flex cursor-pointer items-center gap-1 rounded-forge-default border px-1.5 py-0.5 text-[11px]',
			on
				? 'border-forge-border-color-strong bg-forge-background-color-subtle text-forge-text-color-strong'
				: 'border-forge-border-color-subtle text-forge-text-color-subtle',
		].join(' ');
	}

	protected swatchClass(hex: string): string {
		return [
			'size-[18px] cursor-pointer rounded-forge-default border outline-offset-1',
			this.preferences.accent() === hex
				? 'border-forge-text-color-strong outline outline-1 outline-forge-text-color-strong'
				: 'border-transparent',
		].join(' ');
	}

	protected toggleSidebar(): void {
		this.sidebar().toggle();
	}
}
