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
import { CorDialogClose, CorDialogTrigger, CorSheetContent } from '@forge-ui/engine';
import { DocsPage, DocsPreview, DocsSection } from '../shared/docs';
import { SHEET_DOC } from '../shared/docs-registry';

@Component({
	selector: 'app-sheet-page',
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
		DocsPage,
		DocsPreview,
		DocsSection,
	],
	template: `
		<docs-page [doc]="doc">
			<docs-preview>
				<hlm-sheet #right side="right">
					<hlm-sheet-content *corSheetContent class="w-[22rem] max-w-[90vw]">
						<hlm-sheet-header>
							<h3 hlmSheetTitle>Workspace settings</h3>
							<p hlmSheetDescription>Applies to every project in this workspace.</p>
						</hlm-sheet-header>
						<hlm-sheet-footer>
							<button hlmButton appearance="outline" corDialogClose>Close</button>
						</hlm-sheet-footer>
					</hlm-sheet-content>
				</hlm-sheet>
				<button hlmButton color="primary" [corDialogTriggerFor]="right">Open sheet</button>
			</docs-preview>

			<docs-section heading="sides">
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
			</docs-section>
		</docs-page>
	`,
})
export class SheetPage {
	protected readonly doc = SHEET_DOC;
}
