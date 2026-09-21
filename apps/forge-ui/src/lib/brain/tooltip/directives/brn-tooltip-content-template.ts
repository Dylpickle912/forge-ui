import { Directive, inject, TemplateRef } from '@angular/core';
import { BrnTooltip } from './brn-tooltip';

@Directive({
	selector: '[brnTooltipContent]',
})
export class BrnTooltipDirective {
	private readonly _corTooltipDirective = inject(BrnTooltip, { optional: true });
	private readonly _tpl = inject(TemplateRef);

	constructor() {
		if (!this._corTooltipDirective || !this._tpl) return;
		this._corTooltipDirective.tooltipTemplate.set(this._tpl);
	}
}
