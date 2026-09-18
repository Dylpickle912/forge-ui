import { ChangeDetectionStrategy, Component } from '@angular/core';
import { HlmSidebar, HlmSidebarWrapper } from '@forge-ui';

@Component({
	selector: 'app-root',
	imports: [HlmSidebarWrapper, HlmSidebar],
	changeDetection: ChangeDetectionStrategy.OnPush,
	host: {
		class: 'flex flex-col w-full h-full',
	},
	template: `
		<button (click)="sidebar.toggle()">Toggle</button>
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
