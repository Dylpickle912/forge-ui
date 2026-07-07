import { Directive, inject } from '@angular/core';
import { OreResizablePanel } from '@forge-ui/ore/resizable';

@Directive({
	selector: '[frgResizablePanel],frg-resizable-panel',
	exportAs: 'frgResizablePanel',
	hostDirectives: [
		{
			directive: OreResizablePanel,
			inputs: ['defaultSize', 'id', 'collapsible', 'maxSize', 'minSize'],
		},
	],
	host: {
		'data-slot': 'resizable-panel',
	},
})
export class FrgResizablePanel {
	private readonly _resizablePanel = inject(OreResizablePanel);

	public setSize(size: number) {
		this._resizablePanel.setSize(size);
	}
}
