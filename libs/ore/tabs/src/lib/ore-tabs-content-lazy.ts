import { DestroyRef, Directive, effect, inject, TemplateRef, untracked, ViewContainerRef } from '@angular/core';
import { OreTabs } from './ore-tabs';
import { OreTabsContent } from './ore-tabs-content';

@Directive({
	selector: 'ng-template[oreTabsContentLazy]',
	exportAs: 'oreTabsContentLazy',
})
export class OreTabsContentLazy {
	private readonly _root = inject(OreTabs);
	private readonly _content = inject(OreTabsContent);
	private readonly _templateRef = inject(TemplateRef);
	private readonly _viewContainerRef = inject(ViewContainerRef);
	private readonly _destroyRef = inject(DestroyRef);

	private _hasBeenActivated = false;

	constructor() {
		this._destroyRef.onDestroy(() => this._viewContainerRef.clear());

		effect(() => {
			const activeTab = this._root.$activeTab();
			const contentFor = this._content.contentFor();

			untracked(() => {
				if (activeTab === contentFor && !this._hasBeenActivated) {
					this._viewContainerRef.createEmbeddedView(this._templateRef);
					this._hasBeenActivated = true;
				}
			});
		});
	}
}
