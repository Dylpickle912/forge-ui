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
import { CorDialogClose, CorDialogTrigger, CorSheetContent } from '@forge-ui';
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
		CorSheetContent,
		CorDialogTrigger,
		CorDialogClose,
		DocsPreview,
	],
	template: `
		<docs-preview layout="start">
			<hlm-sheet #left side="left">
				<hlm-sheet-content *corSheetContent class="w-[20rem] max-w-[90vw]">
					<hlm-sheet-header>
						<h3 hlmSheetTitle>Navigation</h3>
						<p hlmSheetDescription>Leading-edge sheets usually hold navigation.</p>
					</hlm-sheet-header>
					<hlm-sheet-footer>
						<button hlmButton appearance="outline" corDialogClose>Close</button>
					</hlm-sheet-footer>
				</hlm-sheet-content>
			</hlm-sheet>
			<button hlmButton appearance="outline" [corDialogTriggerFor]="left">left</button>

			<hlm-sheet #top side="top">
				<hlm-sheet-content *corSheetContent>
					<hlm-sheet-header>
						<h3 hlmSheetTitle>Release 0.0.0 is live</h3>
						<p hlmSheetDescription>Top sheets suit announcements and command bars.</p>
					</hlm-sheet-header>
					<hlm-sheet-footer>
						<button hlmButton appearance="outline" corDialogClose>Close</button>
					</hlm-sheet-footer>
				</hlm-sheet-content>
			</hlm-sheet>
			<button hlmButton appearance="outline" [corDialogTriggerFor]="top">top</button>

			<hlm-sheet #bottom side="bottom">
				<hlm-sheet-content *corSheetContent>
					<hlm-sheet-header>
						<h3 hlmSheetTitle>Filters</h3>
						<p hlmSheetDescription>Bottom sheets read well on touch devices.</p>
					</hlm-sheet-header>
					<hlm-sheet-footer>
						<button hlmButton appearance="outline" corDialogClose>Close</button>
					</hlm-sheet-footer>
				</hlm-sheet-content>
			</hlm-sheet>
			<button hlmButton appearance="outline" [corDialogTriggerFor]="bottom">bottom</button>
		</docs-preview>
	`,
})
export class SheetSidesExample {}
