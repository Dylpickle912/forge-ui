import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { HlmButton, HlmProgress } from '@forge-ui';
import { DocsPreview } from '../../shared/docs';

/** A live value, and the indeterminate state beside it for comparison. */
@Component({
	selector: 'app-progress-basic-example',
	changeDetection: ChangeDetectionStrategy.OnPush,
	imports: [HlmProgress, HlmButton, DocsPreview],
	template: `
		<docs-preview>
			<div class="flex w-full max-w-[26rem] flex-col gap-5">
				<div class="flex flex-col gap-2">
					<div class="flex items-baseline justify-between text-sm">
						<span id="prog-label" class="text-pulsar-text-color-default">Uploading assets</span>
						<span class="font-mono text-xs text-pulsar-text-color-subtle">{{ value() }}%</span>
					</div>
					<hlm-progress id="prog-determinate" [value]="value()" aria-labelledby="prog-label" />
					<div class="flex gap-2">
						<button hlmButton appearance="outline" size="sm" (click)="step(-10)">−10</button>
						<button hlmButton appearance="outline" size="sm" (click)="step(10)">+10</button>
					</div>
				</div>

				<div class="flex flex-col gap-2">
					<span class="text-sm text-pulsar-text-color-default">Connecting — size unknown</span>
					<hlm-progress id="prog-indeterminate" [value]="null" aria-label="Connecting" />
				</div>
			</div>
		</docs-preview>
	`,
})
export class ProgressBasicExample {
	protected readonly value = signal(63);

	protected step(by: number): void {
		this.value.update((current) => Math.min(100, Math.max(0, current + by)));
	}
}
