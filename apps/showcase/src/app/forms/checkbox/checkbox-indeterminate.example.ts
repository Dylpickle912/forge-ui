import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { HlmCheckbox, HlmLabel, type BrnCheckboxState } from '@forge-ui';
import { DocsPreview } from '../../shared/docs';

const SCOPES = ['Read issues', 'Write issues', 'Manage members'] as const;

/**
 * The parent summarises its children: indeterminate while some are on, and toggling it sets
 * all of them. Nothing the user does puts the parent *into* indeterminate directly.
 */
@Component({
	selector: 'app-checkbox-indeterminate-example',
	changeDetection: ChangeDetectionStrategy.OnPush,
	imports: [HlmCheckbox, HlmLabel, DocsPreview],
	template: `
		<docs-preview>
			<div class="flex w-full max-w-[20rem] flex-col gap-3">
				<div class="flex items-center gap-2.5">
					<hlm-checkbox id="cb-all" [checked]="parent()" (changed)="toggleAll($event)" />
					<label hlmLabel for="cb-all">All scopes</label>
				</div>

				<div class="flex flex-col gap-2.5 border-l border-pulsar-border-color-subtle pl-4">
					@for (scope of scopes; track scope; let i = $index) {
						<div class="flex items-center gap-2.5">
							<hlm-checkbox [id]="'cb-' + i" [checked]="values()[i]" (changed)="toggleOne(i, $event)" />
							<label hlmLabel [for]="'cb-' + i">{{ scope }}</label>
						</div>
					}
				</div>
			</div>
		</docs-preview>
	`,
})
export class CheckboxIndeterminateExample {
	protected readonly scopes = SCOPES;
	protected readonly values = signal<boolean[]>([true, false, false]);

	protected readonly parent = computed<BrnCheckboxState>(() => {
		const on = this.values().filter(Boolean).length;
		if (on === 0) return false;
		return on === this.values().length ? true : 'indeterminate';
	});

	protected toggleAll(next: BrnCheckboxState): void {
		this.values.set(this.values().map(() => next === true));
	}

	protected toggleOne(index: number, next: BrnCheckboxState): void {
		this.values.update((current) => current.map((value, i) => (i === index ? next === true : value)));
	}
}
