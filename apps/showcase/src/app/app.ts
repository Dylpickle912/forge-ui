import { ChangeDetectionStrategy, Component } from '@angular/core';
import { HlmButton, HlmSidebar, HlmSidebarWrapper } from '@forge-ui';

@Component({
	selector: 'app-root',
	imports: [HlmSidebarWrapper, HlmSidebar, HlmButton],
	changeDetection: ChangeDetectionStrategy.OnPush,
	host: {
		class: 'flex flex-col w-full h-full',
	},
	template: `
		<div class="flex w-full p-2.5">
			<button hlmButton (click)="sidebar.toggle()">Toggle</button>
		</div>
		<div hlmSidebarWrapper>
			<hlm-sidebar #sidebar>
				Sidebar
			</hlm-sidebar>
			<div class="w-full h-full">
				Content
			</div>
		</div>
	`,
})
export class App {
}
