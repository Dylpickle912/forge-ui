import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { DocsCode, DocsPage, DocsSection } from '../shared/docs';
import { LIBRARY_INDEX, OVERVIEW_DOC } from '../shared/docs-registry';

const INSTALL = `bun add @forge-ui
# peers: tailwindcss v4, tailwind-merge, clsx,
#        class-variance-authority, @angular/cdk`;

const STYLES = `/* styles.css */
@import 'tailwindcss';
@import '@forge-ui/styles.css';`;

@Component({
	selector: 'app-overview-page',
	changeDetection: ChangeDetectionStrategy.OnPush,
	imports: [RouterLink, DocsPage, DocsSection, DocsCode],
	template: `
		<docs-page [doc]="doc">
			<docs-section heading="Install">
				<docs-code [code]="install" />
				<docs-code [code]="styles" />
			</docs-section>

			<section class="grid grid-cols-[repeat(auto-fit,minmax(260px,1fr))] gap-4">
				<div class="rounded-pulsar-default border border-pulsar-border-color-subtle p-5">
					<div class="font-mono text-xs text-pulsar-primary-text">cor*</div>
					<h3 class="mt-1.5 mb-2 text-[17px] text-pulsar-text-color-strong">Engine — headless</h3>
					<p class="m-0 text-pulsar-text-color-subtle">
						Accessible behaviour only: focus management, keyboard nav, ARIA wiring, disabled semantics. No
						visual opinion — bring your own design system.
					</p>
				</div>
				<div class="rounded-pulsar-default border border-pulsar-border-color-subtle p-5">
					<div class="font-mono text-xs text-pulsar-primary-text">hlm*</div>
					<h3 class="mt-1.5 mb-2 text-[17px] text-pulsar-text-color-strong">Shell — styled</h3>
					<p class="m-0 text-pulsar-text-color-subtle">
						Tailwind-styled directives built on the engine, driven by CVA variants and the Pulsar theme
						tokens. Drop in and ship.
					</p>
				</div>
			</section>

			<docs-section heading="Library index">
				<div class="grid grid-cols-[repeat(auto-fill,minmax(150px,1fr))] gap-2">
					@for (entry of libraryIndex; track entry.name) {
						@if (entry.route) {
							<a
								[routerLink]="entry.route"
								class="flex items-center justify-between gap-2 rounded-pulsar-default border border-pulsar-border-color-subtle bg-pulsar-background-color-default px-3 py-2.5 font-mono text-[13px] text-pulsar-text-color-default no-underline hover:border-pulsar-border-color-strong"
							>
								<span>{{ entry.name }}</span>
								<span class="size-1.5 shrink-0 rounded-full bg-pulsar-success-text"></span>
							</a>
						} @else {
							<div
								class="flex items-center justify-between gap-2 rounded-pulsar-default border border-pulsar-border-color-subtle bg-pulsar-background-color-default px-3 py-2.5 font-mono text-[13px] text-pulsar-text-color-default"
							>
								<span>{{ entry.name }}</span>
								<span
									class="size-1.5 shrink-0 rounded-full"
									[class]="entry.shipped ? 'bg-pulsar-success-text' : 'bg-pulsar-border-color-strong'"
								></span>
							</div>
						}
					}
				</div>
				<div class="flex gap-4 text-xs text-pulsar-text-color-subtle">
					<span class="flex items-center gap-1.5">
						<span class="size-1.5 rounded-full bg-pulsar-success-text"></span>shipped
					</span>
					<span class="flex items-center gap-1.5">
						<span class="size-1.5 rounded-full bg-pulsar-border-color-strong"></span>spec only
					</span>
				</div>
			</docs-section>
		</docs-page>
	`,
})
export class OverviewPage {
	protected readonly doc = OVERVIEW_DOC;
	protected readonly libraryIndex = LIBRARY_INDEX;
	protected readonly install = INSTALL;
	protected readonly styles = STYLES;
}
