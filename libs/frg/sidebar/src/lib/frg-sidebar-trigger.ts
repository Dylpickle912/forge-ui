import { ChangeDetectionStrategy, Component, inject, input } from '@angular/core';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { lucidePanelLeft } from '@ng-icons/lucide';
import { FrgButton, provideOreButtonConfig } from '@forge-ui/frg/button';
import { FrgSidebarService } from './frg-sidebar.service';

@Component({
	// eslint-disable-next-line @angular-eslint/component-selector
	selector: 'button[frgSidebarTrigger]',
	imports: [NgIcon],
	providers: [provideIcons({ lucidePanelLeft }), provideOreButtonConfig({ variant: 'ghost', size: 'icon-sm' })],
	changeDetection: ChangeDetectionStrategy.OnPush,
	hostDirectives: [{ directive: FrgButton, inputs: ['variant', 'size'] }],
	host: {
		'data-slot': 'sidebar-trigger',
		'data-sidebar': 'trigger',
		'(click)': '_onClick()',
	},
	template: `
		<ng-icon name="lucidePanelLeft" />
		<span class="sr-only">{{ srOnlyText() }}</span>
	`,
})
export class FrgSidebarTrigger {
	private readonly _sidebarService = inject(FrgSidebarService);

	public readonly srOnlyText = input('Toggle Sidebar');

	protected _onClick(): void {
		this._sidebarService.toggleSidebar();
	}
}
