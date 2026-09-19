import { Directive, signal, TemplateRef } from '@angular/core';

@Directive({
	selector: '[corTooltip]',
})
export class CorTooltip {
	public readonly tooltipTemplate = signal<TemplateRef<unknown> | null>(null);
}
