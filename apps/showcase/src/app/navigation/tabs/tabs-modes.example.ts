import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { HlmTab, HlmTabList, HlmTabPanel, HlmTabs } from '@forge-ui';
import { DocsPreview } from '../../shared/docs';

/**
 * Manual activation and the vertical orientation. In the manual set, arrowing moves focus
 * without switching the panel — press Enter or Space to commit.
 */
@Component({
	selector: 'app-tabs-modes-example',
	changeDetection: ChangeDetectionStrategy.OnPush,
	imports: [HlmTabs, HlmTabList, HlmTab, HlmTabPanel, DocsPreview],
	template: `
		<docs-preview>
			<div class="flex w-full flex-col gap-8">
				<div class="flex flex-col gap-2">
					<h3 class="m-0 text-xs tracking-[0.08em] uppercase text-pulsar-text-color-subtle">
						manual activation
					</h3>
					<div hlmTabs id="tabs-manual" activationMode="manual" [(value)]="report">
						<div hlmTabList>
							<button hlmTab id="tab-daily" value="daily">Daily</button>
							<button hlmTab id="tab-weekly" value="weekly">Weekly</button>
							<button hlmTab id="tab-monthly" value="monthly">Monthly</button>
						</div>
						<div hlmTabPanel="daily" id="panel-daily" class="py-2">Yesterday: 612 requests.</div>
						<div hlmTabPanel="weekly" id="panel-weekly" class="py-2">Last week: 4,180 requests.</div>
						<div hlmTabPanel="monthly" id="panel-monthly" class="py-2">This month: 18,402 requests.</div>
					</div>
				</div>

				<div class="flex flex-col gap-2">
					<h3 class="m-0 text-xs tracking-[0.08em] uppercase text-pulsar-text-color-subtle">vertical</h3>
					<div hlmTabs id="tabs-vertical" orientation="vertical" [(value)]="section">
						<div hlmTabList orientation="vertical">
							<button hlmTab id="tab-general" orientation="vertical" value="general">General</button>
							<button hlmTab id="tab-access" orientation="vertical" value="access">Access</button>
							<button hlmTab id="tab-danger" orientation="vertical" value="danger">Danger zone</button>
						</div>
						<div hlmTabPanel="general" id="panel-general">Name, slug and description.</div>
						<div hlmTabPanel="access" id="panel-access">Who can see and edit this workspace.</div>
						<div hlmTabPanel="danger" id="panel-danger">Transfer or delete the workspace.</div>
					</div>
				</div>
			</div>
		</docs-preview>
	`,
})
export class TabsModesExample {
	protected readonly report = signal('daily');
	protected readonly section = signal('general');
}
