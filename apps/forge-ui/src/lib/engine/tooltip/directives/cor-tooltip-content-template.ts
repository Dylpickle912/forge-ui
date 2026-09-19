import { Directive, inject, TemplateRef } from '@angular/core';
import { CorTooltip } from './cor-tooltip';

@Directive({
	selector: '[corTooltipContent]',
})
export class CorTooltipDirective {
	private readonly _corTooltipDirective = inject(CorTooltip, { optional: true });
	private readonly _tpl = inject(TemplateRef);

	constructor() {
		if (!this._corTooltipDirective || !this._tpl) return;
		this._corTooltipDirective.tooltipTemplate.set(this._tpl);
	}
}
