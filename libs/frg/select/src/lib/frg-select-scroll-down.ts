import { ChangeDetectionStrategy, Component } from '@angular/core';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { lucideChevronDown } from '@ng-icons/lucide';
import { OreSelectScrollDown } from '@forge-ui/ore/select';
import { classes } from '@forge-ui/frg/utils';

@Component({
	selector: 'frg-select-scroll-down',
	imports: [NgIcon],
	providers: [provideIcons({ lucideChevronDown })],
	changeDetection: ChangeDetectionStrategy.OnPush,
	hostDirectives: [OreSelectScrollDown],
	template: `
		<ng-icon name="lucideChevronDown" />
	`,
})
export class FrgSelectScrollDown {
	constructor() {
		classes(() => 'forge-select-scroll-down-button sticky bottom-0 w-full data-hidden:hidden');
	}
}
