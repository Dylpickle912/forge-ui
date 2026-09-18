import { ChangeDetectionStrategy, Component } from '@angular/core';
import { HlmButton, HlmIcon, HlmSidebar, HlmSidebarWrapper, HlmSpinner } from '@forge-ui';

@Component({
	selector: 'app-root',
	imports: [HlmSidebarWrapper, HlmSidebar, HlmButton, HlmIcon, HlmSpinner],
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
				<button hlmButton size="icon">
					<hlm-spinner />
				</button>
				<button hlmButton size="icon">
					<hlm-icon name="star" />
				</button>
			</div>
		</div>
	`,
})
export class App {
}
