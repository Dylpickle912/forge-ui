import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { HlmLabel, HlmRadio, HlmRadioGroup } from '@forge-ui';
import { DocsPreview } from '../../shared/docs';

/** Horizontal layout and the three sizes. Arrow keys work on both axes regardless. */
@Component({
	selector: 'app-radio-group-orientation-example',
	changeDetection: ChangeDetectionStrategy.OnPush,
	imports: [HlmRadioGroup, HlmRadio, HlmLabel, DocsPreview],
	template: `
		<docs-preview>
			<div class="flex w-full flex-col gap-6">
				<div class="flex flex-col gap-2">
					<h3 id="rg-size-label" class="m-0 text-xs tracking-[0.08em] uppercase text-pulsar-text-color-subtle">
						horizontal
					</h3>
					<hlm-radio-group orientation="horizontal" [(value)]="density" aria-labelledby="rg-size-label">
						@for (option of densities; track option) {
							<div class="flex items-center gap-2">
								<hlm-radio [id]="'rg-d-' + option" [value]="option" />
								<label hlmLabel [for]="'rg-d-' + option">{{ option }}</label>
							</div>
						}
					</hlm-radio-group>
				</div>

				<div class="flex flex-col gap-2">
					<h3 class="m-0 text-xs tracking-[0.08em] uppercase text-pulsar-text-color-subtle">sizes</h3>
					<div class="flex items-center gap-5">
						<div class="flex items-center gap-2">
							<hlm-radio-group [value]="'on'" class="contents">
								<hlm-radio id="rg-s-sm" size="sm" value="on" />
							</hlm-radio-group>
							<label hlmLabel for="rg-s-sm" size="sm">sm</label>
						</div>
						<div class="flex items-center gap-2">
							<hlm-radio-group [value]="'on'" class="contents">
								<hlm-radio id="rg-s-md" value="on" />
							</hlm-radio-group>
							<label hlmLabel for="rg-s-md">default</label>
						</div>
						<div class="flex items-center gap-2">
							<hlm-radio-group [value]="'on'" class="contents">
								<hlm-radio id="rg-s-lg" size="lg" value="on" />
							</hlm-radio-group>
							<label hlmLabel for="rg-s-lg" size="lg">lg</label>
						</div>
					</div>
				</div>
			</div>
		</docs-preview>
	`,
})
export class RadioGroupOrientationExample {
	protected readonly densities = ['compact', 'cosy', 'roomy'];
	protected readonly density = signal('cosy');
}
