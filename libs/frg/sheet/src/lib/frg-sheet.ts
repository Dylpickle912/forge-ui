import { ChangeDetectionStrategy, Component, forwardRef } from '@angular/core';
import { OreDialog, provideOreDialogDefaultOptions } from '@forge-ui/ore/dialog';
import { OreSheet } from '@forge-ui/ore/sheet';
import { FrgSheetOverlay } from './frg-sheet-overlay';

@Component({
	selector: 'frg-sheet',
	exportAs: 'frgSheet',
	imports: [FrgSheetOverlay],
	providers: [
		{
			provide: OreDialog,
			useExisting: forwardRef(() => OreSheet),
		},
		{
			provide: OreSheet,
			useExisting: forwardRef(() => FrgSheet),
		},
		provideOreDialogDefaultOptions({
			// add custom options here
		}),
	],
	changeDetection: ChangeDetectionStrategy.OnPush,
	template: `
		<frg-sheet-overlay />
		<ng-content />
	`,
})
export class FrgSheet extends OreSheet {}
