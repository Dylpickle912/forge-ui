import { ChangeDetectionStrategy, Component } from '@angular/core';
import { HlmToggle } from '@forge-ui';
import { DocsPreview } from '../../shared/docs';

/** Both appearances in both states, the three sizes, and disabled. */
@Component({
	selector: 'app-toggle-variants-example',
	changeDetection: ChangeDetectionStrategy.OnPush,
	imports: [HlmToggle, DocsPreview],
	template: `
		<docs-preview layout="start">
			<button hlmToggle id="tg-ghost-off">ghost, off</button>
			<button hlmToggle id="tg-ghost-on" [pressed]="true">ghost, on</button>
			<button hlmToggle appearance="outline" id="tg-outline-off">outline, off</button>
			<button hlmToggle appearance="outline" id="tg-outline-on" [pressed]="true">outline, on</button>

			<span class="h-6 w-px bg-pulsar-border-color-subtle"></span>

			<button hlmToggle appearance="outline" size="sm" id="tg-sm" [pressed]="true">sm</button>
			<button hlmToggle appearance="outline" id="tg-md" [pressed]="true">default</button>
			<button hlmToggle appearance="outline" size="lg" id="tg-lg" [pressed]="true">lg</button>

			<span class="h-6 w-px bg-pulsar-border-color-subtle"></span>

			<button hlmToggle appearance="outline" id="tg-disabled" [pressed]="true" disabled>disabled</button>
		</docs-preview>
	`,
})
export class ToggleVariantsExample {}
