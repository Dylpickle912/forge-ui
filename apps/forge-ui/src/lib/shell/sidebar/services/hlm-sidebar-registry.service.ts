import { computed, Injectable, signal } from '@angular/core';
import { HlmSidebarService } from './hlm-sidebar.service';

@Injectable({
	providedIn: 'root'
})
export class HlmSidebarRegistryService {
	private readonly sidebars = signal<Map<string, HlmSidebarService>>(new Map());

	public register(id: string, service: HlmSidebarService): void {
		this.sidebars.update(map => {
			const newMap = new Map(map);
			newMap.set(id, service);
			return newMap;
		});
	}

	public unregister(id: string): void {
		this.sidebars.update(map => {
			const newMap = new Map(map);
			newMap.delete(id);
			return newMap;
		});
	}

	public get(id: string) {
		return computed(() => this.sidebars().get(id));
	}
}
