import { Directive, inject, input, Input } from '@angular/core';
import { provideBrnTooltipDefaultOptions } from '../../../brain/tooltip/brn-tooltip.token';
import { BrnTooltipTrigger } from '../../../brain';

export const DEFAULT_TOOLTIP_CONTENT_CLASSES =
	'bg-pulsar-tooltip-background-color text-pulsar-tooltip-foreground-color z-50 w-fit rounded-pulsar-default px-3 py-1.5 text-xs text-balance';

@Directive({
	selector: '[hlmTooltipTrigger],[hlmTooltip]',
	providers: [
		provideBrnTooltipDefaultOptions({
			showDelay: 250,
			hideDelay: 100,
			exitAnimationDuration: 0,
			tooltipContentClasses: DEFAULT_TOOLTIP_CONTENT_CLASSES,
		})
	],
	hostDirectives: [
		{
			directive: BrnTooltipTrigger,
			inputs: [
				'brnTooltipDisabled: hlmTooltipDisabled',
				'aria-describedby',
				'position',
				'positionAtOrigin',
				'hideDelay',
				'showDelay',
				'exitAnimationDuration',
				'touchGestures',
			]
		}
	]
})
export class HlmTooltipTrigger {
	private readonly brnTooltipTrigger = inject(BrnTooltipTrigger);

	@Input('hlmTooltipTrigger')
	set hlmTooltipTrigger(value: ReturnType<BrnTooltipTrigger['brnTooltipTrigger']>) {
		this.brnTooltipTrigger.brnTooltipTrigger.set(value);
	}

	@Input('hlmTooltip')
	set hlmTooltip(value: ReturnType<BrnTooltipTrigger['brnTooltipTrigger']>) {
		this.brnTooltipTrigger.brnTooltipTrigger.set(value);
	}

	public setContent(content: ReturnType<BrnTooltipTrigger['brnTooltipTrigger']>): void {
		this.brnTooltipTrigger.brnTooltipTrigger.set(content);
	}
}
