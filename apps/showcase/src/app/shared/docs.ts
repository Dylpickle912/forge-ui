import { ChangeDetectionStrategy, Component, computed, input, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { HlmButton } from '@forge-ui';
import { ComponentDoc, DOC_STATUS_META, DocProp } from './docs-model';
import { DOC_ORDER } from './docs-registry';

/**
 * Presentational shell for the showcase.
 *
 * A component page supplies a {@link ComponentDoc} and projects its live demos; everything
 * below the demos — Usage, API, Do/Don't, Accessibility and the prev/next pager — is rendered
 * from the doc object, so pages stay small and every page looks identical.
 */

/** Small uppercase section label used throughout the design. */
@Component({
	selector: 'docs-section',
	changeDetection: ChangeDetectionStrategy.OnPush,
	host: { class: 'flex flex-col gap-3' },
	template: `
		<div class="flex items-center justify-between gap-3">
			<h2 class="m-0 text-xs font-medium tracking-[0.1em] uppercase text-forge-text-color-subtle">
				{{ heading() }}
			</h2>
			<ng-content select="[docsSectionAction]" />
		</div>
		<ng-content />
	`,
})
export class DocsSection {
	public readonly heading = input.required<string>();
}

/** Bordered surface that live demos sit on. */
@Component({
	selector: 'docs-preview',
	changeDetection: ChangeDetectionStrategy.OnPush,
	host: {
		class:
			'block rounded-forge-default border border-forge-border-color-subtle bg-forge-background-color-subtle overflow-hidden',
	},
	template: `
		<div [class]="innerClass()">
			<ng-content />
		</div>
	`,
})
export class DocsPreview {
	/** `center` is the hero layout; `grid` is the form-style two-column layout. */
	public readonly layout = input<'center' | 'start' | 'grid'>('center');

	protected readonly innerClass = computed(() => {
		switch (this.layout()) {
			case 'grid':
				return 'grid grid-cols-[repeat(auto-fit,minmax(240px,1fr))] gap-5 p-8';
			case 'start':
				return 'flex flex-wrap items-center gap-3 p-6';
			default:
				return 'flex flex-wrap items-center justify-center gap-3 px-6 py-10';
		}
	});
}

/** Monospaced code block with an optional copy button. */
@Component({
	selector: 'docs-code',
	changeDetection: ChangeDetectionStrategy.OnPush,
	imports: [HlmButton],
	host: { class: 'block' },
	template: `
		@if (copyable()) {
			<div class="mb-3 flex items-center justify-end">
				<button hlmButton appearance="outline" size="sm" type="button" (click)="copy()">
					{{ copied() ? 'Copied' : 'Copy' }}
				</button>
			</div>
		}
		<pre
			class="m-0 overflow-x-auto rounded-forge-default border border-forge-border-color-subtle bg-forge-background-color-subtle p-4 font-mono text-xs leading-relaxed text-forge-text-color-default"
		><code>{{ code() }}</code></pre>
	`,
})
export class DocsCode {
	public readonly code = input.required<string>();
	public readonly copyable = input(false);

	protected readonly copied = signal(false);

	protected copy(): void {
		void navigator.clipboard?.writeText(this.code()).catch(() => undefined);
		this.copied.set(true);
		setTimeout(() => this.copied.set(false), 1400);
	}
}

/** Name / type / default / description reference table. */
@Component({
	selector: 'docs-api-table',
	changeDetection: ChangeDetectionStrategy.OnPush,
	host: {
		class: 'block overflow-x-auto rounded-forge-default border border-forge-border-color-subtle',
	},
	template: `
		<div class="min-w-[560px]">
			<div
				class="grid grid-cols-[1.1fr_1.4fr_0.8fr_2fr] gap-3 border-b border-forge-border-color-subtle bg-forge-background-color-subtle px-4 py-2.5 text-[11px] tracking-[0.08em] uppercase text-forge-text-color-subtle"
			>
				<span>Name</span>
				<span>Type</span>
				<span>Default</span>
				<span>Description</span>
			</div>
			@for (row of rows(); track row.name) {
				<div
					class="grid grid-cols-[1.1fr_1.4fr_0.8fr_2fr] items-start gap-3 border-b border-forge-border-color-subtle px-4 py-3 last:border-b-0"
				>
					<span class="font-mono text-xs text-forge-text-color-strong">{{ row.name }}</span>
					<span class="font-mono text-xs break-words text-forge-primary-text">{{ row.type }}</span>
					<span class="font-mono text-xs text-forge-text-color-subtle">{{ row.def }}</span>
					<span class="text-[13px] text-forge-text-color-default">{{ row.desc }}</span>
				</div>
			}
		</div>
	`,
})
export class DocsApiTable {
	public readonly rows = input.required<DocProp[]>();
}

/** Paired Do / Don't guidance cards. */
@Component({
	selector: 'docs-guidelines',
	changeDetection: ChangeDetectionStrategy.OnPush,
	host: { class: 'grid grid-cols-[repeat(auto-fit,minmax(260px,1fr))] gap-4' },
	template: `
		<div
			class="rounded-forge-default border border-forge-border-color-subtle border-l-2 border-l-forge-success-text px-5 py-4"
		>
			<h3 class="m-0 mb-2.5 text-[13px] tracking-[0.06em] uppercase text-forge-success-text">Do</h3>
			<div class="flex flex-col gap-2">
				@for (item of dos(); track item) {
					<span class="text-[13.5px] text-forge-text-color-default">{{ item }}</span>
				}
			</div>
		</div>
		<div
			class="rounded-forge-default border border-forge-border-color-subtle border-l-2 border-l-forge-error-text px-5 py-4"
		>
			<h3 class="m-0 mb-2.5 text-[13px] tracking-[0.06em] uppercase text-forge-error-text">Don't</h3>
			<div class="flex flex-col gap-2">
				@for (item of donts(); track item) {
					<span class="text-[13.5px] text-forge-text-color-default">{{ item }}</span>
				}
			</div>
		</div>
	`,
})
export class DocsGuidelines {
	public readonly dos = input.required<string[]>();
	public readonly donts = input.required<string[]>();
}

/** Bulleted accessibility notes. */
@Component({
	selector: 'docs-a11y-notes',
	changeDetection: ChangeDetectionStrategy.OnPush,
	host: {
		class:
			'flex flex-col gap-2.5 rounded-forge-default border border-forge-border-color-subtle bg-forge-background-color-subtle px-5 py-4',
	},
	template: `
		@for (note of notes(); track note) {
			<div class="flex items-baseline gap-2.5">
				<span class="size-[5px] shrink-0 rounded-full bg-forge-primary"></span>
				<span class="text-[13.5px] text-forge-text-color-default">{{ note }}</span>
			</div>
		}
	`,
})
export class DocsA11yNotes {
	public readonly notes = input.required<string[]>();
}

/**
 * Stands in for the body of a page that has not been written yet: what the element is for,
 * which layers it is planned to have, where its code will live and what to build next.
 */
@Component({
	selector: 'docs-stub',
	changeDetection: ChangeDetectionStrategy.OnPush,
	host: { class: 'block' },
	template: `
		@let d = doc();
		<div
			class="flex flex-col gap-4 rounded-forge-default border border-dashed border-forge-border-color-strong bg-forge-background-color-subtle px-6 py-7"
		>
			<div class="flex flex-col gap-1.5">
				<h2 class="m-0 text-[15px] font-medium text-forge-text-color-strong">{{ headline() }}</h2>
				<p class="m-0 max-w-[62ch] text-[13.5px] text-forge-text-color-subtle">{{ blurb() }}</p>
			</div>

			<div class="grid grid-cols-[repeat(auto-fit,minmax(240px,1fr))] gap-2">
				@for (path of paths(); track path.dir) {
					<div
						class="rounded-forge-default border border-forge-border-color-subtle bg-forge-background-color-default px-3 py-2.5"
					>
						<div class="mb-1 text-[11px] tracking-[0.08em] uppercase text-forge-text-color-subtle">
							{{ path.layer }}
						</div>
						<code class="font-mono text-xs break-all text-forge-text-color-default">{{ path.dir }}</code>
					</div>
				}
			</div>

			@if (d.ticket) {
				<a
					[href]="'https://app.clickup.com/t/' + d.ticket"
					target="_blank"
					rel="noreferrer"
					class="self-start font-mono text-xs text-forge-primary-text no-underline hover:underline"
				>
					Track this element in ClickUp &#8599;
				</a>
			}
		</div>
	`,
})
export class DocsStub {
	public readonly doc = input.required<ComponentDoc>();

	protected readonly headline = computed(() =>
		this.doc().status === 'undocumented' ? 'Shipped, but not documented yet' : 'Not implemented yet',
	);

	protected readonly blurb = computed(() =>
		this.doc().status === 'undocumented'
			? 'The code is in the library and usable today — this page still needs its examples, API table and guidance.'
			: 'The directories below are scaffolded and empty. Implement the layers, then fill this page in with examples, an API table and guidance.',
	);

	/** The directories this element's code belongs in, derived from its layers and id. */
	protected readonly paths = computed(() => {
		const d = this.doc();
		const layers = d.layers ?? { helm: true, brain: false };
		const rows: { layer: string; dir: string }[] = [];

		if (layers.brain) {
			rows.push({ layer: 'Brain — headless (Brn*)', dir: `apps/forge-ui/src/lib/brain/${d.id}/` });
		}
		if (layers.helm) {
			rows.push({ layer: 'Helm — styled (Hlm*)', dir: `apps/forge-ui/src/lib/helm/${d.id}/` });
		}
		if (d.category) {
			rows.push({ layer: 'Docs', dir: `apps/showcase/src/app/${categoryDir(d.category)}/${d.id}/` });
		}
		return rows;
	});
}

/** Sidebar group label to the directory it maps to on disk — `Date & time` → `date-time`. */
export function categoryDir(label: string): string {
	return label
		.toLowerCase()
		.replace(/&/g, '')
		.trim()
		.replace(/[^a-z0-9]+/g, '-')
		.replace(/^-|-$/g, '');
}

/** Full component page: header, projected demos, then everything derived from the doc. */
@Component({
	selector: 'docs-page',
	changeDetection: ChangeDetectionStrategy.OnPush,
	imports: [RouterLink, DocsSection, DocsCode, DocsApiTable, DocsGuidelines, DocsA11yNotes, DocsStub],
	host: { class: 'block' },
	template: `
		@let d = doc();
		<div class="mx-auto flex w-full max-w-[940px] flex-col gap-10 px-6 pt-10 pb-20">
			<header class="flex flex-col gap-2.5">
				<div class="flex flex-wrap items-center gap-2">
					<h1 class="m-0 text-3xl font-bold tracking-tight text-forge-text-color-heading">{{ d.title }}</h1>
					<span [class]="statusClass()">{{ statusLabel() }}</span>
					@if (d.category) {
						<span class="font-mono text-xs text-forge-text-color-subtle">{{ d.category }}</span>
					}
				</div>
				<p class="m-0 max-w-[62ch] text-base text-forge-text-color-subtle">{{ d.lead }}</p>
				@if (d.importLine) {
					<div class="mt-1 flex flex-wrap gap-1.5">
						<code
							class="rounded-forge-default border border-forge-border-color-subtle bg-forge-background-color-subtle px-2 py-1 font-mono text-xs text-forge-text-color-default"
						>
							{{ d.importLine }}
						</code>
						@if (d.brainLine) {
							<code
								class="rounded-forge-default border border-forge-border-color-subtle bg-forge-background-color-subtle px-2 py-1 font-mono text-xs text-forge-text-color-subtle"
							>
								{{ d.brainLine }}
							</code>
						}
					</div>
				}
			</header>

			@if (d.notes?.length) {
				<div
					class="flex flex-col gap-1.5 rounded-forge-default border border-forge-warning-text/40 bg-forge-warning-background-transparent px-3.5 py-3 text-sm text-forge-text-color-default"
				>
					@for (note of d.notes ?? []; track note) {
						<p class="m-0">{{ note }}</p>
					}
				</div>
			}

			<!-- Live examples for this element. -->
			<div class="flex flex-col gap-8">
				<ng-content />
			</div>

			@if (isStub()) {
				<docs-stub [doc]="d" />
			}

			@if (d.code) {
				<docs-section heading="Usage">
					<docs-code [code]="d.code" [copyable]="true" />
				</docs-section>
			}

			@if (d.props?.length) {
				<docs-section heading="API">
					<docs-api-table [rows]="d.props ?? []" />
				</docs-section>
			}

			@if (d.keyboard?.length) {
				<docs-section heading="Keyboard">
					<dl class="m-0 grid grid-cols-[minmax(7rem,auto)_1fr] gap-x-5 gap-y-2 text-sm">
						@for (row of keyboardRows(); track row.keys) {
							<dt class="m-0 font-mono text-xs text-forge-text-color-strong">{{ row.keys }}</dt>
							<dd class="m-0 text-forge-text-color-subtle">{{ row.does }}</dd>
						}
					</dl>
				</docs-section>
			}

			@if (d.dos?.length || d.donts?.length) {
				<docs-guidelines [dos]="d.dos ?? []" [donts]="d.donts ?? []" />
			}

			@if (d.a11y?.length) {
				<docs-section heading="Accessibility">
					<docs-a11y-notes [notes]="d.a11y ?? []" />
				</docs-section>
			}

			<nav class="flex justify-between gap-3 border-t border-forge-border-color-subtle pt-4 text-sm">
				<a
					[routerLink]="'/' + prev().id"
					class="rounded-forge-default border border-forge-border-color-subtle px-2.5 py-2 text-forge-text-color-subtle no-underline hover:border-forge-border-color-strong"
				>
					&#8592; {{ prev().title }}
				</a>
				<a
					[routerLink]="'/' + next().id"
					class="rounded-forge-default border border-forge-border-color-subtle px-2.5 py-2 text-forge-text-color-subtle no-underline hover:border-forge-border-color-strong"
				>
					{{ next().title }} &#8594;
				</a>
			</nav>
		</div>
	`,
})
export class DocsPage {
	public readonly doc = input.required<ComponentDoc>();

	/** "Left / Right — previous and next segment" becomes a two-column row. */
	protected readonly keyboardRows = computed(() =>
		(this.doc().keyboard ?? []).map((line) => {
			const [keys, ...rest] = line.split(' — ');
			return { keys, does: rest.join(' — ') };
		}),
	);

	protected readonly statusLabel = computed(() => DOC_STATUS_META[this.doc().status].label);

	protected readonly statusClass = computed(() =>
		[
			'rounded-forge-default border px-1.5 py-0.5 text-[11px] tracking-[0.08em] uppercase',
			DOC_STATUS_META[this.doc().status].pill,
		].join(' '),
	);

	/** A page with no usage snippet and no API rows is a scaffold waiting to be filled in. */
	protected readonly isStub = computed(() => {
		const d = this.doc();
		return !d.code && !d.props?.length;
	});

	private readonly index = computed(() => {
		const at = DOC_ORDER.findIndex((entry) => entry.id === this.doc().id);
		return at === -1 ? 0 : at;
	});

	protected readonly prev = computed(() => DOC_ORDER[(this.index() - 1 + DOC_ORDER.length) % DOC_ORDER.length]);
	protected readonly next = computed(() => DOC_ORDER[(this.index() + 1) % DOC_ORDER.length]);
}

/** Convenience barrel for page components. */
export const DOCS_IMPORTS = [DocsPage, DocsSection, DocsPreview, DocsCode, DocsApiTable] as const;
