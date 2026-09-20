import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LIBRARY_INDEX } from '../../shared/docs-registry';

/** Every component the library intends to ship; the shipped ones link to their page. */
@Component({
	selector: 'app-overview-library-index-example',
	changeDetection: ChangeDetectionStrategy.OnPush,
	imports: [RouterLink],
	host: { class: 'flex flex-col gap-3' },
	template: `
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
	`,
})
export class OverviewLibraryIndexExample {
	protected readonly libraryIndex = LIBRARY_INDEX;
}
