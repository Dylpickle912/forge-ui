import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { HlmToggleGroup, HlmToggleGroupItem } from '@forge-ui';
import { DocsPreview } from '../../shared/docs';

/** Many of many, and the loose appearance with a disabled member. */
@Component({
	selector: 'app-toggle-group-multiple-example',
	changeDetection: ChangeDetectionStrategy.OnPush,
	imports: [HlmToggleGroup, HlmToggleGroupItem, DocsPreview],
	template: `
		<docs-preview>
			<div class="flex flex-col items-center gap-3">
				<div hlmToggleGroup id="tgg-marks" type="multiple" [(value)]="marks" aria-label="Text style">
					<button hlmToggleGroupItem id="tgg-bold" appearance="outline" value="bold" aria-label="Bold">
						<b>B</b>
					</button>
					<button hlmToggleGroupItem id="tgg-italic" appearance="outline" value="italic" aria-label="Italic">
						<i>I</i>
					</button>
					<button
						hlmToggleGroupItem
						id="tgg-strike"
						appearance="outline"
						value="strike"
						disabled
						aria-label="Strikethrough"
					>
						<span class="line-through">S</span>
					</button>
				</div>
				<p class="m-0 text-sm text-pulsar-text-color-default" [class]="sampleClass()">The quick brown fox.</p>
				<span class="font-mono text-xs text-pulsar-text-color-subtle">value = [{{ marks().join(', ') }}]</span>
			</div>
		</docs-preview>
	`,
})
export class ToggleGroupMultipleExample {
	protected readonly marks = signal<string[]>(['bold']);

	protected sampleClass(): string {
		return [this.marks().includes('bold') ? 'font-bold' : '', this.marks().includes('italic') ? 'italic' : '']
			.filter(Boolean)
			.join(' ');
	}
}
