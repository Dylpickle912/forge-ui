import { ChangeDetectionStrategy, Component } from '@angular/core';

/** The two layers of the library, side by side. */
@Component({
	selector: 'app-overview-layers-example',
	changeDetection: ChangeDetectionStrategy.OnPush,
	host: { class: 'grid grid-cols-[repeat(auto-fit,minmax(260px,1fr))] gap-4' },
	template: `
		<div class="rounded-pulsar-default border border-pulsar-border-color-subtle p-5">
			<div class="font-mono text-xs text-pulsar-primary-text">cor*</div>
			<h3 class="mt-1.5 mb-2 text-[17px] text-pulsar-text-color-strong">Engine — headless</h3>
			<p class="m-0 text-pulsar-text-color-subtle">
				Accessible behaviour only: focus management, keyboard nav, ARIA wiring, disabled semantics. No visual
				opinion — bring your own design system.
			</p>
		</div>
		<div class="rounded-pulsar-default border border-pulsar-border-color-subtle p-5">
			<div class="font-mono text-xs text-pulsar-primary-text">hlm*</div>
			<h3 class="mt-1.5 mb-2 text-[17px] text-pulsar-text-color-strong">Shell — styled</h3>
			<p class="m-0 text-pulsar-text-color-subtle">
				Tailwind-styled directives built on the engine, driven by CVA variants and the Pulsar theme tokens. Drop
				in and ship.
			</p>
		</div>
	`,
})
export class OverviewLayersExample {}
