import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { HlmLabel, HlmSwitch } from '@forge-ui';
import { DocsPreview } from '../../shared/docs';

/** Applies the moment it is flipped — no Save button in sight. */
@Component({
	selector: 'app-switch-basic-example',
	changeDetection: ChangeDetectionStrategy.OnPush,
	imports: [HlmSwitch, HlmLabel, DocsPreview],
	template: `
		<docs-preview>
			<div class="flex w-full max-w-[22rem] flex-col gap-3">
				<div class="flex items-center justify-between gap-4">
					<div class="flex flex-col">
						<label hlmLabel for="sw-notify">Email notifications</label>
						<span class="text-xs text-pulsar-text-color-subtle">Saved as soon as you flip it.</span>
					</div>
					<hlm-switch id="sw-notify" [(checked)]="notify" />
				</div>
				<span class="font-mono text-xs text-pulsar-text-color-subtle">checked = {{ notify() }}</span>
			</div>
		</docs-preview>
	`,
})
export class SwitchBasicExample {
	protected readonly notify = signal(true);
}
