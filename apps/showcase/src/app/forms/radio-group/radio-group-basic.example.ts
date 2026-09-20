import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { HlmLabel, HlmRadio, HlmRadioGroup } from '@forge-ui';
import { DocsPreview } from '../../shared/docs';

const PLANS = [
	{ value: 'free', label: 'Free', hint: 'One project, community support.' },
	{ value: 'pro', label: 'Pro', hint: 'Unlimited projects and email support.' },
	{ value: 'enterprise', label: 'Enterprise', hint: 'Contact sales.', disabled: true },
];

/** Tab in once, then use the arrow keys — the disabled option is skipped. */
@Component({
	selector: 'app-radio-group-basic-example',
	changeDetection: ChangeDetectionStrategy.OnPush,
	imports: [HlmRadioGroup, HlmRadio, HlmLabel, DocsPreview],
	template: `
		<docs-preview>
			<div class="flex w-full max-w-[24rem] flex-col gap-3">
				<h3 id="rg-plan-label" class="m-0 text-sm font-medium text-pulsar-text-color-strong">Plan</h3>
				<hlm-radio-group [(value)]="plan" aria-labelledby="rg-plan-label">
					@for (option of plans; track option.value) {
						<div class="flex items-start gap-2.5">
							<hlm-radio
								[id]="'rg-' + option.value"
								[value]="option.value"
								[disabled]="!!option.disabled"
								class="mt-0.5"
							/>
							<div class="flex flex-col">
								<label hlmLabel [for]="'rg-' + option.value" [disabled]="!!option.disabled">
									{{ option.label }}
								</label>
								<span class="text-xs text-pulsar-text-color-subtle">{{ option.hint }}</span>
							</div>
						</div>
					}
				</hlm-radio-group>
				<span class="font-mono text-xs text-pulsar-text-color-subtle">value = {{ plan() }}</span>
			</div>
		</docs-preview>
	`,
})
export class RadioGroupBasicExample {
	protected readonly plans = PLANS;
	protected readonly plan = signal('free');
}
