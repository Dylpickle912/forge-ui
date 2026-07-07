import { ChangeDetectionStrategy, Component, forwardRef } from '@angular/core';
import { OreDialog, provideOreDialogDefaultOptions } from '@forge-ui/ore/dialog';
import { FrgDialogOverlay } from './frg-dialog-overlay';

@Component({
	selector: 'frg-dialog',
	exportAs: 'frgDialog',
	imports: [FrgDialogOverlay],
	providers: [
		{
			provide: OreDialog,
			useExisting: forwardRef(() => FrgDialog),
		},
		provideOreDialogDefaultOptions({
			// add custom options here
		}),
	],
	changeDetection: ChangeDetectionStrategy.OnPush,
	template: `
		<frg-dialog-overlay />
		<ng-content />
	`,
})
export class FrgDialog extends OreDialog {}
