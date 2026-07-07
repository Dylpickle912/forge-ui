import { ChangeDetectionStrategy, Component, forwardRef } from '@angular/core';
import { OreDialog, provideOreDialogDefaultOptions } from '@forge-ui/ore/dialog';
import { OreDrawer } from '@forge-ui/ore/drawer';
import { FrgDrawerOverlay } from './frg-drawer-overlay';

@Component({
	selector: 'frg-drawer',
	exportAs: 'frgDrawer',
	imports: [FrgDrawerOverlay],
	providers: [
		{
			provide: OreDialog,
			useExisting: forwardRef(() => FrgDrawer),
		},
		{
			provide: OreDrawer,
			useExisting: forwardRef(() => FrgDrawer),
		},
		provideOreDialogDefaultOptions({
			// add custom options here
		}),
	],
	changeDetection: ChangeDetectionStrategy.OnPush,
	template: `
		<frg-drawer-overlay />
		<ng-content />
	`,
})
export class FrgDrawer extends OreDrawer {}
