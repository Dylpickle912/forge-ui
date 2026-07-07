import { computed, Directive, effect, inject, TemplateRef, ViewContainerRef } from '@angular/core';
import { injectOreCommand } from './ore-command.token';

@Directive({
	selector: '[oreCommandEmpty]',
})
export class OreCommandEmpty {
	private readonly _templateRef = inject<TemplateRef<void>>(TemplateRef);
	private readonly _viewContainerRef = inject(ViewContainerRef);
	private readonly _command = injectOreCommand();

	/** Determine if the command has any visible items */
	private readonly _visible = computed(() => this._command.items().some((item) => item.visible()));

	constructor() {
		effect(() => {
			if (this._visible()) {
				this._viewContainerRef.clear();
			} else {
				this._viewContainerRef.createEmbeddedView(this._templateRef);
			}
		});
	}
}
