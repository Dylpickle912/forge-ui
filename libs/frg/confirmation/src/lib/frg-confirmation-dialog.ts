import { ChangeDetectionStrategy, Component } from '@angular/core';
import { injectConfirmationContext } from '@forge-ui/ore/confirmation';
import { FrgButton } from '@forge-ui/frg/button';
import { classes } from '@forge-ui/frg/utils';

/** The styled confirmation dialog body rendered by `OreConfirmationService`. */
@Component({
	selector: 'frg-confirmation-dialog',
	imports: [FrgButton],
	changeDetection: ChangeDetectionStrategy.OnPush,
	host: { 'data-slot': 'confirmation-dialog', role: 'alertdialog' },
	template: `
		<div class="flex flex-col gap-2 text-center sm:text-left">
			@if (ctx.title) {
				<h2 class="text-lg font-semibold">{{ ctx.title }}</h2>
			}
			@if (ctx.description) {
				<p class="text-sm text-muted-foreground">{{ ctx.description }}</p>
			}
		</div>

		<div class="mt-6 flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
			<button frgBtn variant="outline" (click)="cancel()">{{ ctx.cancelText }}</button>
			<button frgBtn variant="flat" [color]="ctx.confirmColor ?? 'primary'" (click)="confirm()">
				{{ ctx.confirmText }}
			</button>
		</div>
	`,
})
export class FrgConfirmationDialog {
	protected readonly ctx = injectConfirmationContext();

	constructor() {
		classes(
			() =>
				'forge-confirmation-dialog block w-full max-w-md rounded-lg border bg-background p-6 text-foreground shadow-lg outline-none',
		);
	}

	protected confirm(): void {
		this.ctx.close(true);
	}

	protected cancel(): void {
		this.ctx.close(false);
	}
}
