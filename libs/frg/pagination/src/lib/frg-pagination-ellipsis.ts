import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { lucideEllipsis } from '@ng-icons/lucide';
import { classes } from '@forge-ui/frg/utils';

@Component({
	selector: 'frg-pagination-ellipsis',
	imports: [NgIcon],
	providers: [provideIcons({ lucideEllipsis })],
	changeDetection: ChangeDetectionStrategy.OnPush,
	host: { 'data-slot': 'pagination-ellipsis' },
	template: `
		<ng-icon name="lucideEllipsis" />
		<span class="sr-only">{{ srOnlyText() }}</span>
	`,
})
export class FrgPaginationEllipsis {
	/** Screen reader only text for the ellipsis */
	public readonly srOnlyText = input<string>('More pages');

	constructor() {
		classes(() => 'forge-pagination-ellipsis flex items-center justify-center');
	}
}
