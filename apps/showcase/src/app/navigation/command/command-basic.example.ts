import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import {
	BrnCommand,
	HlmCommand,
	HlmCommandEmpty,
	HlmCommandGroup,
	HlmCommandGroupLabel,
	HlmCommandInput,
	HlmCommandItem,
	HlmCommandList,
	HlmKbd,
} from '@forge-ui';
import { DocsPreview } from '../../shared/docs';

/**
 * Type to filter, arrow to move, Enter to run. Try "create" — it finds New project through
 * the synonyms in its value, which the label never shows.
 */
@Component({
	selector: 'app-command-basic-example',
	changeDetection: ChangeDetectionStrategy.OnPush,
	imports: [
		HlmCommand,
		HlmCommandInput,
		HlmCommandList,
		HlmCommandGroup,
		HlmCommandGroupLabel,
		HlmCommandItem,
		HlmCommandEmpty,
		HlmKbd,
		BrnCommand,
		DocsPreview,
	],
	template: `
		<docs-preview>
			<div class="flex w-full max-w-[26rem] flex-col gap-3">
				<div hlmCommand #c="brnCommand" id="cmd-root">
					<input
						hlmCommandInput
						id="cmd-input"
						placeholder="Type a command or search…"
						aria-label="Search commands"
					/>

					<div hlmCommandList id="cmd-list">
						<div hlmCommandGroup>
							<div hlmCommandGroupLabel>Projects</div>
							<div hlmCommandItem="new project create add" id="cmd-new" (selected)="run('New project')">
								New project
							</div>
							<div hlmCommandItem="import git clone" id="cmd-import" (selected)="run('Import from Git')">
								Import from Git
							</div>
							<div hlmCommandItem="archive" disabled id="cmd-archive">Archive project (disabled)</div>
						</div>

						<div hlmCommandGroup>
							<div hlmCommandGroupLabel>Settings</div>
							<div hlmCommandItem="members people team invite" id="cmd-members" (selected)="run('Members')">
								Members
								<kbd hlmKbd size="sm" class="ms-auto">⌘M</kbd>
							</div>
							<div hlmCommandItem="billing plan invoice" id="cmd-billing" (selected)="run('Billing')">
								Billing
							</div>
							<div hlmCommandItem="theme appearance dark light" id="cmd-theme" (selected)="run('Theme')">
								Change theme
							</div>
						</div>

						@if (c.empty()) {
							<div hlmCommandEmpty id="cmd-empty">Nothing matches “{{ c.query() }}”.</div>
						}
					</div>
				</div>

				<span class="font-mono text-xs text-pulsar-text-color-subtle">last = {{ last() }}</span>
			</div>
		</docs-preview>
	`,
})
export class CommandBasicExample {
	protected readonly last = signal('—');

	protected run(name: string): void {
		this.last.set(name);
	}
}
