import { inject, Injectable, InjectionToken, type Provider } from '@angular/core';
import { injectSkipDelay } from '@forge-ui/ore/core';

export interface OreTooltipGroupOptions {
	/** Time (ms) after the last tooltip closes during which others open instantly. `0` disables it. */
	skipDelayDuration: number;
}

const defaultGroupOptions: OreTooltipGroupOptions = { skipDelayDuration: 300 };

const BRN_TOOLTIP_GROUP_OPTIONS = new InjectionToken<OreTooltipGroupOptions>('OreTooltipGroupOptions');

/** Skip-delay coordinator for grouped tooltips; provide via `provideOreTooltipGroup` on the wrapper. */
@Injectable()
export class OreTooltipGroup {
	private readonly _options = inject(BRN_TOOLTIP_GROUP_OPTIONS);
	private readonly _skipDelay = injectSkipDelay(() => this._options.skipDelayDuration);

	/** Whether the next tooltip waits for its show delay, or opens instantly within the skip window. */
	public readonly isOpenDelayed = this._skipDelay.isOpenDelayed;

	public onOpen(): void {
		this._skipDelay.open();
	}

	public onClose(): void {
		this._skipDelay.close();
	}
}

export function provideOreTooltipGroup(options?: Partial<OreTooltipGroupOptions>): Provider[] {
	return [{ provide: BRN_TOOLTIP_GROUP_OPTIONS, useValue: { ...defaultGroupOptions, ...options } }, OreTooltipGroup];
}
