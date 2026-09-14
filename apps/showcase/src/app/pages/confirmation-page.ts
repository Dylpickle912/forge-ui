import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { FrgButton } from '@forge-ui/frg/button';
import { OreConfirmationService } from '@forge-ui/ore/confirmation';
import { type ApiRow, DOCS_IMPORTS } from '../shared/docs';

@Component({
	selector: 'app-confirmation-page',
	imports: [DOCS_IMPORTS, FrgButton],
	changeDetection: ChangeDetectionStrategy.OnPush,
	template: `
		<docs-page
			title="Confirmation"
			lead="A service that opens a confirm dialog and emits true only when confirmed."
		>
			<docs-section heading="Example">
				<docs-example caption="The subscribe callback runs only on confirm" [code]="code">
					<button frgBtn color="danger" (click)="remove()">Delete file</button>
					<span class="text-sm text-muted-foreground">{{ status() }}</span>
				</docs-example>
			</docs-section>

			<docs-section heading="API">
				<docs-api-table [rows]="api" />
			</docs-section>
		</docs-page>
	`,
})
export class ConfirmationPage {
	private readonly _confirmation = inject(OreConfirmationService);
	protected readonly status = signal('No action yet.');

	protected remove(): void {
		this.status.set('Awaiting confirmation…');
		this._confirmation
			.confirm({
				title: 'Delete file?',
				description: 'This action cannot be undone.',
				confirmText: 'Delete',
				cancelText: 'Keep',
				confirmColor: 'danger',
			})
			.subscribe(() => this.status.set('Deleted! (confirmed)'));
		// If cancelled/dismissed, the observable completes without emitting, so status stays "Awaiting…".
	}

	protected readonly code = `confirm() {
  this.confirmation
    .confirm({ title: 'Delete file?', confirmColor: 'danger' })
    .subscribe(() => this.reallyDelete()); // runs only on confirm
}`;

	protected readonly api: ApiRow[] = [
		{ name: 'confirm(config)', type: 'Observable<true>', description: 'Emits true on confirm; completes silently otherwise.' },
		{ name: 'config.title / description', type: 'string', description: 'Dialog copy.' },
		{ name: 'config.confirmColor', type: `'primary' | 'success' | 'danger' | 'info' | 'warning'`, default: `'primary'`, description: 'Confirm button color.' },
		{ name: 'provideFrgConfirmation()', type: 'provider', description: 'Wires the styled dialog + defaults.' },
	];
}
