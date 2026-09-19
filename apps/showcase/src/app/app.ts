import { ChangeDetectionStrategy, Component } from '@angular/core';
import {
	HlmButton,
	HlmIcon,
	HlmPopoverContent,
	HlmSidebar,
	HlmSidebarWrapper,
	HlmSpinner,
	HlmTooltipTrigger
} from '@forge-ui';
import { CorPopover, CorPopoverContent, CorPopoverTrigger } from '../../../forge-ui/src/lib/engine';

@Component({
	selector: 'app-root',
	imports: [HlmSidebarWrapper, HlmSidebar, HlmButton, HlmIcon, HlmSpinner, CorPopover, CorPopoverTrigger, HlmPopoverContent, CorPopoverContent, HlmTooltipTrigger],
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
				<cor-popover>
					<button hlmButton size="icon" corPopoverTrigger hlmTooltip="Open Popover">
						<hlm-icon name="star" />
					</button>

					<div hlmPopoverContent *corPopoverContent="let ctx">
						Popover Content!
					</div>
				</cor-popover>
			</div>
		</div>
	`,
})
export class App {
}
