import { Directive, inject, input, Input } from '@angular/core';
import { provideCorTooltipDefaultOptions } from '../../../engine/tooltip/cor-tooltip.token';
import { CorTooltipTrigger } from '../../../engine';

export const DEFAULT_TOOLTIP_CONTENT_CLASSES =
	'bg-pulsar-tooltip-background-color text-pulsar-tooltip-foreground-color z-50 w-fit rounded-pulsar-default px-3 py-1.5 text-xs text-balance';

@Directive({
	selector: '[hlmTooltipTrigger],[hlmTooltip]',
	providers: [
		provideCorTooltipDefaultOptions({
			showDelay: 250,
			hideDelay: 100,
			exitAnimationDuration: 0,
			tooltipContentClasses: DEFAULT_TOOLTIP_CONTENT_CLASSES,
		})
	],
	hostDirectives: [
		{
			directive: CorTooltipTrigger,
			inputs: [
				'corTooltipDisabled: hlmTooltipDisabled',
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
	private readonly corTooltipTrigger = inject(CorTooltipTrigger);

	@Input('hlmTooltipTrigger')
	set hlmTooltipTrigger(value: ReturnType<CorTooltipTrigger['corTooltipTrigger']>) {
		this.corTooltipTrigger.corTooltipTrigger.set(value);
	}

	@Input('hlmTooltip')
	set hlmTooltip(value: ReturnType<CorTooltipTrigger['corTooltipTrigger']>) {
		this.corTooltipTrigger.corTooltipTrigger.set(value);
	}

	public setContent(content: ReturnType<CorTooltipTrigger['corTooltipTrigger']>): void {
		this.corTooltipTrigger.corTooltipTrigger.set(content);
	}
}
