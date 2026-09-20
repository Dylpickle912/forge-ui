import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { HlmButton, HlmMenuContent, HlmMenuItem, HlmMenuLabel } from '@forge-ui';
import { CorMenu, CorMenuContent, CorMenuItem, CorMenuTrigger } from '@forge-ui';
import { DocsPreview } from '../../shared/docs';

const COLUMNS = ['Status', 'Assignee', 'Due date', 'Labels'];

/** A menu of toggles: keepOpen leaves it up so several can be flipped in one visit. */
@Component({
	selector: 'app-menu-keep-open-example',
	changeDetection: ChangeDetectionStrategy.OnPush,
	imports: [
		HlmButton,
		HlmMenuContent,
		HlmMenuItem,
		HlmMenuLabel,
		CorMenu,
		CorMenuContent,
		CorMenuItem,
		CorMenuTrigger,
		DocsPreview,
	],
	template: `
		<docs-preview>
			<div class="flex flex-col items-center gap-3">
				<cor-menu #columnsMenu side="bottom" align="end" [sideOffset]="6">
					<div hlmMenuContent *corMenuContent class="w-48">
						<div hlmMenuLabel>Visible columns</div>
						@for (column of columns; track column) {
							<button hlmMenuItem keepOpen [id]="'mk-' + column" (selected)="toggle(column)">
								<span class="w-4 text-pulsar-primary-text">{{ visible().includes(column) ? '✓' : '' }}</span>
								{{ column }}
							</button>
						}
					</div>
				</cor-menu>

				<button hlmButton appearance="outline" id="mk-trigger" [corMenuTriggerFor]="columnsMenu">
					Columns
				</button>
				<span class="font-mono text-xs text-pulsar-text-color-subtle">[{{ visible().join(', ') }}]</span>
			</div>
		</docs-preview>
	`,
})
export class MenuKeepOpenExample {
	protected readonly columns = COLUMNS;
	protected readonly visible = signal<string[]>(['Status', 'Assignee']);

	protected toggle(column: string): void {
		this.visible.update((current) =>
			current.includes(column) ? current.filter((entry) => entry !== column) : [...current, column],
		);
	}
}
