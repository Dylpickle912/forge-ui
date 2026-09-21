import { Directive, signal, TemplateRef } from '@angular/core';

@Directive({
	selector: '[brnTooltip]',
})
export class BrnTooltip {
	public readonly tooltipTemplate = signal<TemplateRef<unknown> | null>(null);
}
