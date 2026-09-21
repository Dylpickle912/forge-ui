import { ChangeDetectionStrategy, Component } from '@angular/core';
import {
	HlmButton,
	HlmSheet,
	HlmSheetContent,
	HlmSheetDescription,
	HlmSheetFooter,
	HlmSheetHeader,
	HlmSheetTitle,
} from '@forge-ui';
import { BrnDialogClose, BrnDialogTrigger, BrnSheetContent } from '@forge-ui';
import { DocsPreview } from '../../shared/docs';

/** The remaining three viewport edges, each with the content it suits. */
@Component({
	selector: 'app-sheet-sides-example',
	changeDetection: ChangeDetectionStrategy.OnPush,
	imports: [
		HlmButton,
		HlmSheet,
		HlmSheetContent,
		HlmSheetHeader,
		HlmSheetFooter,
		HlmSheetTitle,
		HlmSheetDescription,
		BrnSheetContent,
		BrnDialogTrigger,
		BrnDialogClose,
		DocsPreview,
	],
	template: `
		<docs-preview layout="start">
			<hlm-sheet #left side="left">
				<hlm-sheet-content *brnSheetContent class="w-[20rem] max-w-[90vw]">
					<hlm-sheet-header>
						<h3 hlmSheetTitle>Navigation</h3>
						<p hlmSheetDescription>Leading-edge sheets usually hold navigation.</p>
					</hlm-sheet-header>
					<hlm-sheet-footer>
						<button hlmButton appearance="outline" brnDialogClose>Close</button>
					</hlm-sheet-footer>
				</hlm-sheet-content>
			</hlm-sheet>
			<button hlmButton appearance="outline" [brnDialogTriggerFor]="left">left</button>

			<hlm-sheet #top side="top">
				<hlm-sheet-content *brnSheetContent>
					<hlm-sheet-header>
						<h3 hlmSheetTitle>Release 0.0.0 is live</h3>
						<p hlmSheetDescription>Top sheets suit announcements and command bars.</p>
					</hlm-sheet-header>
					<hlm-sheet-footer>
						<button hlmButton appearance="outline" brnDialogClose>Close</button>
					</hlm-sheet-footer>
				</hlm-sheet-content>
			</hlm-sheet>
			<button hlmButton appearance="outline" [brnDialogTriggerFor]="top">top</button>

			<hlm-sheet #bottom side="bottom">
				<hlm-sheet-content *brnSheetContent>
					<hlm-sheet-header>
						<h3 hlmSheetTitle>Filters</h3>
						<p hlmSheetDescription>Bottom sheets read well on touch devices.</p>
					</hlm-sheet-header>
					<hlm-sheet-footer>
						<button hlmButton appearance="outline" brnDialogClose>Close</button>
					</hlm-sheet-footer>
				</hlm-sheet-content>
			</hlm-sheet>
			<button hlmButton appearance="outline" [brnDialogTriggerFor]="bottom">bottom</button>
		</docs-preview>
	`,
})
export class SheetSidesExample {}
