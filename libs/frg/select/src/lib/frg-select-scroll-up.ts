import { ChangeDetectionStrategy, Component } from '@angular/core';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { lucideChevronUp } from '@ng-icons/lucide';
import { OreSelectScrollUp } from '@forge-ui/ore/select';
import { classes } from '@forge-ui/frg/utils';

@Component({
	selector: 'frg-select-scroll-up',
	imports: [NgIcon],
	providers: [provideIcons({ lucideChevronUp })],
	changeDetection: ChangeDetectionStrategy.OnPush,
	hostDirectives: [OreSelectScrollUp],
	template: `
		<ng-icon name="lucideChevronUp" />
	`,
})
export class FrgSelectScrollUp {
	constructor() {
		classes(() => 'forge-select-scroll-up-button sticky top-0 w-full data-hidden:hidden');
	}
}
