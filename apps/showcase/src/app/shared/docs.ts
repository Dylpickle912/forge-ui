import { ChangeDetectionStrategy, Component, input } from '@angular/core';

export interface ApiRow {
	name: string;
	type: string;
	default?: string;
	description: string;
}

/** Page wrapper: title, lead, and a vertical stack of sections. */
@Component({
	selector: 'docs-page',
	changeDetection: ChangeDetectionStrategy.OnPush,
	template: `
		<div class="mx-auto max-w-3xl px-6 py-10">
			<h1 class="text-3xl font-bold tracking-tight">{{ title() }}</h1>
			@if (lead()) {
				<p class="mt-2 text-lg text-muted-foreground">{{ lead() }}</p>
			}
			<div class="mt-10 flex flex-col gap-12">
				<ng-content />
			</div>
		</div>
	`,
})
export class DocsPage {
	public readonly title = input('');
	public readonly lead = input('');
}

/** A titled section with an optional heading. */
@Component({
	selector: 'docs-section',
	changeDetection: ChangeDetectionStrategy.OnPush,
	template: `
		<section class="flex flex-col gap-4">
			@if (heading()) {
				<h2 class="text-xl font-semibold tracking-tight">{{ heading() }}</h2>
			}
			<ng-content />
		</section>
	`,
})
export class DocsSection {
	public readonly heading = input('');
}

/** A live example card with an optional caption and a code snippet below the preview. */
@Component({
	selector: 'docs-example',
	changeDetection: ChangeDetectionStrategy.OnPush,
	template: `
		<div class="overflow-hidden rounded-lg border">
			@if (caption()) {
				<div class="border-b px-4 py-2 text-sm text-muted-foreground">{{ caption() }}</div>
			}
			<div class="flex flex-wrap items-center gap-3 p-6">
				<ng-content />
			</div>
			@if (code()) {
				<pre
					class="overflow-x-auto border-t bg-muted/40 p-4 text-xs leading-relaxed"
				><code>{{ code() }}</code></pre>
			}
		</div>
	`,
})
export class DocsExample {
	public readonly caption = input('');
	public readonly code = input('');
}

/** An API reference table (inputs / outputs / methods). */
@Component({
	selector: 'docs-api-table',
	changeDetection: ChangeDetectionStrategy.OnPush,
	template: `
		<div class="overflow-x-auto rounded-lg border">
			<table class="w-full border-collapse text-left text-sm">
				<thead class="bg-muted/40 text-muted-foreground">
					<tr>
						<th class="px-4 py-2 font-medium">Name</th>
						<th class="px-4 py-2 font-medium">Type</th>
						<th class="px-4 py-2 font-medium">Default</th>
						<th class="px-4 py-2 font-medium">Description</th>
					</tr>
				</thead>
				<tbody>
					@for (row of rows(); track row.name) {
						<tr class="border-t align-top">
							<td class="px-4 py-2 font-mono text-xs">{{ row.name }}</td>
							<td class="px-4 py-2 font-mono text-xs text-muted-foreground">{{ row.type }}</td>
							<td class="px-4 py-2 font-mono text-xs text-muted-foreground">{{ row.default ?? '—' }}</td>
							<td class="px-4 py-2">{{ row.description }}</td>
						</tr>
					}
				</tbody>
			</table>
		</div>
	`,
})
export class DocsApiTable {
	public readonly rows = input<ApiRow[]>([]);
}

export const DOCS_IMPORTS = [DocsPage, DocsSection, DocsExample, DocsApiTable] as const;
