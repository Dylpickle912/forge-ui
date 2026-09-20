import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { HlmToggle } from '@forge-ui';
import { DocsPreview } from '../../shared/docs';

/** Icon-only toggles with a constant accessible name — aria-pressed carries the state. */
@Component({
	selector: 'app-toggle-basic-example',
	changeDetection: ChangeDetectionStrategy.OnPush,
	imports: [HlmToggle, DocsPreview],
	template: `
		<docs-preview>
			<div class="flex items-center gap-1">
				<button hlmToggle id="tg-bold" [(pressed)]="bold" aria-label="Bold"><b>B</b></button>
				<button hlmToggle id="tg-italic" [(pressed)]="italic" aria-label="Italic"><i>I</i></button>
				<button hlmToggle id="tg-underline" [(pressed)]="underline" aria-label="Underline">
					<span class="underline">U</span>
				</button>
			</div>
			<p class="m-0 max-w-[22rem] text-sm" [class]="previewClass()">The quick brown fox.</p>
		</docs-preview>
	`,
})
export class ToggleBasicExample {
	protected readonly bold = signal(true);
	protected readonly italic = signal(false);
	protected readonly underline = signal(false);

	protected previewClass(): string {
		return [
			this.bold() ? 'font-bold' : '',
			this.italic() ? 'italic' : '',
			this.underline() ? 'underline' : '',
			'text-pulsar-text-color-default',
		]
			.filter(Boolean)
			.join(' ');
	}
}
