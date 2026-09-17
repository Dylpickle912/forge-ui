import { inject, Injectable } from '@angular/core';
import { HlmSidebarRegistryService } from './hlm-sidebar-registry.service';

@Injectable({
	providedIn: 'root'
})
export class HlmSidebarAccessorService {
	private readonly sidebarRegistryService = inject(HlmSidebarRegistryService);

	public get(id: string) {
		return this.sidebarRegistryService.get(id);
	}

	public toggle(id: string): void {
		this.get(id)()?.toggleSidebar();
	}
}
