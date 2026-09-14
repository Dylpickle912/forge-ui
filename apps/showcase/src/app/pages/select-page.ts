import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { toSignal } from '@angular/core/rxjs-interop';
import { FrgSelectImports } from '@forge-ui/frg/select';
import { type ApiRow, DOCS_IMPORTS } from '../shared/docs';

const FRUITS = ['Apple', 'Apricot', 'Banana', 'Blueberry', 'Cherry', 'Grape', 'Mango', 'Orange', 'Peach', 'Pear'];

@Component({
	selector: 'app-select-page',
	imports: [DOCS_IMPORTS, FrgSelectImports, ReactiveFormsModule],
	changeDetection: ChangeDetectionStrategy.OnPush,
	template: `
		<docs-page
			title="Select"
			lead="A select whose trigger can be a value button or a search input. Autocomplete behavior, folded in."
		>
			<docs-section heading="Default trigger">
				<docs-example caption="Standard value trigger">
					<frg-select [(value)]="basic" class="w-56">
						<frg-select-trigger class="w-56">
							<frg-select-value placeholder="Pick a fruit" />
						</frg-select-trigger>
						<ng-template frgSelectPortal>
							<frg-select-content class="w-56">
								@for (fruit of allFruits; track fruit) {
									<frg-select-item [value]="fruit">{{ fruit }}</frg-select-item>
								}
							</frg-select-content>
						</ng-template>
					</frg-select>
					<span class="text-sm text-muted-foreground">Selected: {{ basic() ?? '—' }}</span>
				</docs-example>
			</docs-section>

			<docs-section heading="Search trigger (form-controlled)">
				<p class="text-sm text-muted-foreground">
					The search input is a <code class="font-mono">ControlValueAccessor</code>; here it's bound to a reactive
					<code class="font-mono">FormControl</code> and the list is filtered by the developer.
				</p>
				<docs-example caption="Type to filter — filtering is up to you" [code]="searchCode">
					<frg-select [(value)]="picked" [(search)]="query" class="w-56">
						<input frgSelectSearchTrigger [formControl]="queryCtrl" placeholder="Search fruit…" class="w-56" />
						<ng-template frgSelectPortal>
							<frg-select-content class="w-56">
								@for (fruit of filtered(); track fruit) {
									<frg-select-item [value]="fruit">{{ fruit }}</frg-select-item>
								} @empty {
									<div class="px-3 py-2 text-sm text-muted-foreground">No matches</div>
								}
							</frg-select-content>
						</ng-template>
					</frg-select>
					<span class="text-sm text-muted-foreground">Selected: {{ picked() ?? '—' }}</span>
				</docs-example>
			</docs-section>

			<docs-section heading="API additions">
				<docs-api-table [rows]="api" />
			</docs-section>
		</docs-page>
	`,
})
export class SelectPage {
	protected readonly allFruits = FRUITS;

	protected readonly basic = signal<string | null>(null);
	protected readonly picked = signal<string | null>(null);

	protected readonly query = signal('');
	protected readonly queryCtrl = new FormControl('', { nonNullable: true });
	private readonly _query = toSignal(this.queryCtrl.valueChanges, { initialValue: '' });

	protected readonly filtered = computed(() => {
		const q = this._query().toLowerCase().trim();
		return q ? FRUITS.filter((f) => f.toLowerCase().includes(q)) : FRUITS;
	});

	protected readonly searchCode = `<frg-select [(value)]="picked">
  <input frgSelectSearchTrigger [formControl]="queryCtrl" placeholder="Search…" />
  <ng-template frgSelectPortal>
    <frg-select-content>
      @for (item of filtered(); track item) {
        <frg-select-item [value]="item">{{ item }}</frg-select-item>
      }
    </frg-select-content>
  </ng-template>
</frg-select>`;

	protected readonly api: ApiRow[] = [
		{ name: 'frgSelectSearchTrigger', type: 'directive (on input)', description: 'Search-input trigger; a CVA over the query string.' },
		{ name: 'search', type: 'model<string>', default: `''`, description: 'Two-way bindable search query on the select.' },
		{ name: 'searchChange', type: 'output<string>', description: 'Emits as the query changes. You filter the items.' },
	];
}
