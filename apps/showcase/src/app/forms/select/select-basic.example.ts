import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { HlmLabel, HlmSelectContent, HlmSelectOption, HlmSelectTrigger } from '@forge-ui';
import { BrnSelect, BrnSelectContent, BrnSelectOption, BrnSelectTrigger } from '@forge-ui';
import { DocsPreview } from '../../shared/docs';

const REGIONS = [
	{ value: 'eu-west', label: 'Europe (Ireland)' },
	{ value: 'eu-central', label: 'Europe (Frankfurt)' },
	{ value: 'us-east', label: 'US East (Virginia)' },
	{ value: 'us-west', label: 'US West (Oregon)' },
	{ value: 'ap-south', label: 'Asia Pacific (Mumbai)', disabled: true },
];

/** Open it and type — "us" jumps to the US options. It opens onto the current choice. */
@Component({
	selector: 'app-select-basic-example',
	changeDetection: ChangeDetectionStrategy.OnPush,
	imports: [
		HlmSelectTrigger,
		HlmSelectContent,
		HlmSelectOption,
		HlmLabel,
		BrnSelect,
		BrnSelectTrigger,
		BrnSelectContent,
		BrnSelectOption,
		DocsPreview,
	],
	template: `
		<docs-preview>
			<div class="flex w-full max-w-[20rem] flex-col gap-1.5">
				<label hlmLabel for="select-region">Deployment region</label>

				<brn-select #region [(value)]="value" side="bottom" align="start" [sideOffset]="6">
					<div hlmSelectContent *brnSelectContent id="select-panel" class="w-[20rem]">
						@for (option of regions; track option.value) {
							<button
								hlmSelectOption
								[hlmSelectOption]="option.value"
								[disabled]="!!option.disabled"
								[id]="'opt-' + option.value"
							>
								<span class="w-4 text-pulsar-primary-text">{{ value() === option.value ? '✓' : '' }}</span>
								{{ option.label }}
							</button>
						}
					</div>
				</brn-select>

				<button hlmSelectTrigger id="select-region" [brnSelectTriggerFor]="region">
					<span [class]="label() ? '' : 'text-pulsar-text-color-subtle'">
						{{ label() ?? 'Choose a region' }}
					</span>
					<span aria-hidden="true" class="text-pulsar-text-color-subtle">▾</span>
				</button>

				<span class="font-mono text-xs text-pulsar-text-color-subtle">value = {{ value() ?? 'null' }}</span>
			</div>
		</docs-preview>
	`,
})
export class SelectBasicExample {
	protected readonly regions = REGIONS;
	protected readonly value = signal<string | null>('eu-west');

	/**
	 * Derived from the same data the options are built from. The options only exist while the
	 * overlay is open, so reading the label off the chosen option would leave the trigger blank
	 * until the user had opened it once.
	 */
	protected readonly label = computed(
		() => this.regions.find((option) => option.value === this.value())?.label ?? null,
	);
}
