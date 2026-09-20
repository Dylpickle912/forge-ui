import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import {
	HlmButton,
	HlmMenuContent,
	HlmMenuItem,
	HlmMenuLabel,
	HlmMenuSeparator,
	HlmMenuShortcut,
} from '@forge-ui';
import { CorMenu, CorMenuContent, CorMenuItem, CorMenuTrigger } from '@forge-ui';
import { DocsPreview } from '../../shared/docs';

/** Open it, then use the arrows or type the first letters of an item. */
@Component({
	selector: 'app-menu-basic-example',
	changeDetection: ChangeDetectionStrategy.OnPush,
	imports: [
		HlmButton,
		HlmMenuContent,
		HlmMenuItem,
		HlmMenuLabel,
		HlmMenuSeparator,
		HlmMenuShortcut,
		CorMenu,
		CorMenuContent,
		CorMenuItem,
		CorMenuTrigger,
		DocsPreview,
	],
	template: `
		<docs-preview>
			<div class="flex flex-col items-center gap-3">
				<cor-menu #menu side="bottom" align="start" [sideOffset]="6">
					<div hlmMenuContent *corMenuContent id="menu-panel" class="w-56">
						<div hlmMenuLabel>Workspace</div>
						<button hlmMenuItem id="mi-rename" (selected)="run('Rename')">
							Rename <span hlmMenuShortcut>⌘R</span>
						</button>
						<button hlmMenuItem id="mi-duplicate" (selected)="run('Duplicate')">Duplicate</button>
						<button hlmMenuItem id="mi-settings" (selected)="run('Settings')">
							Settings <span hlmMenuShortcut>⌘,</span>
						</button>
						<button hlmMenuItem id="mi-archive" disabled>Archive</button>
						<div hlmMenuSeparator></div>
						<button hlmMenuItem id="mi-delete" color="error" (selected)="run('Delete')">Delete</button>
					</div>
				</cor-menu>

				<button hlmButton appearance="outline" id="menu-trigger" [corMenuTriggerFor]="menu">Actions</button>
				<span class="font-mono text-xs text-pulsar-text-color-subtle">last = {{ last() }}</span>
			</div>
		</docs-preview>
	`,
})
export class MenuBasicExample {
	protected readonly last = signal('—');

	protected run(action: string): void {
		this.last.set(action);
	}
}
