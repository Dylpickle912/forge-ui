import { Directive, inject, input } from '@angular/core';
import { HlmSidebarAccessorService } from '../services';

@Directive({
	selector: 'button[hlmSidebarTrigger]',
	host: {
		'data-slot': 'sidebar-trigger',
		'data-sidebar': 'trigger',
		'[attr.data-sidebar-id]': 'targetSidebarId()',
		'(click)': 'sidebarAccessorService.toggle(this.targetSidebarId())'
	}
})
export class HlmSidebarTrigger {
	protected readonly sidebarAccessorService = inject(HlmSidebarAccessorService);

	public readonly targetSidebarId = input.required<string>({
		alias: 'hlmSidebarTrigger'
	});
}
