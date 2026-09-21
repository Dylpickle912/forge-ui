import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { HlmLabel, HlmSelectContent, HlmSelectOption, HlmSelectTrigger } from '@forge-ui';
import { BrnSelect, BrnSelectContent, BrnSelectOption, BrnSelectTrigger } from '@forge-ui';
import { DocsPreview } from '../../shared/docs';

/** The three sizes, an empty placeholder, the error state and a disabled trigger. */
@Component({
	selector: 'app-select-states-example',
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
		<docs-preview layout="grid">
			<div class="flex flex-col gap-1.5">
				<label hlmLabel for="sel-sm" size="sm">sm</label>
				<brn-select #small [(value)]="plan">
					<div hlmSelectContent *brnSelectContent>
						<button hlmSelectOption="free">Free</button>
						<button hlmSelectOption="pro">Pro</button>
					</div>
				</brn-select>
				<button hlmSelectTrigger size="sm" id="sel-sm" [brnSelectTriggerFor]="small">
					{{ small.selectedLabel() ?? 'Plan' }}
				</button>
			</div>

			<div class="flex flex-col gap-1.5">
				<label hlmLabel for="sel-empty">Placeholder</label>
				<brn-select #empty>
					<div hlmSelectContent *brnSelectContent>
						<button hlmSelectOption="a">Option A</button>
						<button hlmSelectOption="b">Option B</button>
					</div>
				</brn-select>
				<button hlmSelectTrigger id="sel-empty" [brnSelectTriggerFor]="empty">
					<span [class]="empty.selectedLabel() ? '' : 'text-pulsar-text-color-subtle'">
						{{ empty.selectedLabel() ?? 'Nothing chosen' }}
					</span>
				</button>
			</div>

			<div class="flex flex-col gap-1.5">
				<label hlmLabel for="sel-error" color="error">Error</label>
				<brn-select #bad>
					<div hlmSelectContent *brnSelectContent>
						<button hlmSelectOption="a">Option A</button>
					</div>
				</brn-select>
				<button hlmSelectTrigger id="sel-error" [error]="true" [brnSelectTriggerFor]="bad">
					<span class="text-pulsar-text-color-subtle">Required</span>
				</button>
				<span class="text-xs text-pulsar-error-text">Choose an option.</span>
			</div>

			<div class="flex flex-col gap-1.5">
				<label hlmLabel for="sel-disabled" disabled>Disabled</label>
				<brn-select #off>
					<div hlmSelectContent *brnSelectContent>
						<button hlmSelectOption="a">Option A</button>
					</div>
				</brn-select>
				<button hlmSelectTrigger id="sel-disabled" [disabled]="true" [brnSelectTriggerFor]="off">
					Locked
				</button>
			</div>
		</docs-preview>
	`,
})
export class SelectStatesExample {
	protected readonly plan = signal<string | null>('pro');
}
