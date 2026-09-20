import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { HlmTab, HlmTabList, HlmTabPanel, HlmTabs } from '@forge-ui';
import { DocsPreview } from '../../shared/docs';

/** Tab in once, then arrow through — the disabled tab is skipped. */
@Component({
	selector: 'app-tabs-basic-example',
	changeDetection: ChangeDetectionStrategy.OnPush,
	imports: [HlmTabs, HlmTabList, HlmTab, HlmTabPanel, DocsPreview],
	template: `
		<docs-preview>
			<div hlmTabs id="tabs-basic" [(value)]="tab" class="w-full max-w-[30rem]">
				<div hlmTabList>
					<button hlmTab id="tab-overview" value="overview">Overview</button>
					<button hlmTab id="tab-usage" value="usage">Usage</button>
					<button hlmTab id="tab-billing" value="billing" disabled>Billing</button>
					<button hlmTab id="tab-members" value="members">Members</button>
				</div>

				<div hlmTabPanel="overview" id="panel-overview" class="py-2">
					A workspace groups projects that share members and billing.
				</div>
				<div hlmTabPanel="usage" id="panel-usage" class="py-2">
					18,402 requests this month, against a limit of 50,000.
				</div>
				<div hlmTabPanel="billing" id="panel-billing" class="py-2">Only an owner can see billing.</div>
				<div hlmTabPanel="members" id="panel-members" class="py-2">Four members, two with admin rights.</div>
			</div>
		</docs-preview>
	`,
})
export class TabsBasicExample {
	protected readonly tab = signal('overview');
}
