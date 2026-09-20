import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { HlmLabel, HlmSelectContent, HlmSelectOption, HlmSelectTrigger } from '@forge-ui';
import { CorSelect, CorSelectContent, CorSelectOption, CorSelectTrigger } from '@forge-ui';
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
		CorSelect,
		CorSelectTrigger,
		CorSelectContent,
		CorSelectOption,
		DocsPreview,
	],
	template: `
		<docs-preview layout="grid">
			<div class="flex flex-col gap-1.5">
				<label hlmLabel for="sel-sm" size="sm">sm</label>
				<cor-select #small [(value)]="plan">
					<div hlmSelectContent *corSelectContent>
						<button hlmSelectOption="free">Free</button>
						<button hlmSelectOption="pro">Pro</button>
					</div>
				</cor-select>
				<button hlmSelectTrigger size="sm" id="sel-sm" [corSelectTriggerFor]="small">
					{{ small.selectedLabel() ?? 'Plan' }}
				</button>
			</div>

			<div class="flex flex-col gap-1.5">
				<label hlmLabel for="sel-empty">Placeholder</label>
				<cor-select #empty>
					<div hlmSelectContent *corSelectContent>
						<button hlmSelectOption="a">Option A</button>
						<button hlmSelectOption="b">Option B</button>
					</div>
				</cor-select>
				<button hlmSelectTrigger id="sel-empty" [corSelectTriggerFor]="empty">
					<span [class]="empty.selectedLabel() ? '' : 'text-pulsar-text-color-subtle'">
						{{ empty.selectedLabel() ?? 'Nothing chosen' }}
					</span>
				</button>
			</div>

			<div class="flex flex-col gap-1.5">
				<label hlmLabel for="sel-error" color="error">Error</label>
				<cor-select #bad>
					<div hlmSelectContent *corSelectContent>
						<button hlmSelectOption="a">Option A</button>
					</div>
				</cor-select>
				<button hlmSelectTrigger id="sel-error" [error]="true" [corSelectTriggerFor]="bad">
					<span class="text-pulsar-text-color-subtle">Required</span>
				</button>
				<span class="text-xs text-pulsar-error-text">Choose an option.</span>
			</div>

			<div class="flex flex-col gap-1.5">
				<label hlmLabel for="sel-disabled" disabled>Disabled</label>
				<cor-select #off>
					<div hlmSelectContent *corSelectContent>
						<button hlmSelectOption="a">Option A</button>
					</div>
				</cor-select>
				<button hlmSelectTrigger id="sel-disabled" [disabled]="true" [corSelectTriggerFor]="off">
					Locked
				</button>
			</div>
		</docs-preview>
	`,
})
export class SelectStatesExample {
	protected readonly plan = signal<string | null>('pro');
}
