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

/** The default trailing-edge sheet, opened from a `brnDialogTriggerFor` button. */
@Component({
	selector: 'app-sheet-basic-example',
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
		<docs-preview>
			<hlm-sheet #right side="right">
				<hlm-sheet-content *brnSheetContent class="w-[22rem] max-w-[90vw]">
					<hlm-sheet-header>
						<h3 hlmSheetTitle>Workspace settings</h3>
						<p hlmSheetDescription>Applies to every project in this workspace.</p>
					</hlm-sheet-header>
					<hlm-sheet-footer>
						<button hlmButton appearance="outline" brnDialogClose>Close</button>
					</hlm-sheet-footer>
				</hlm-sheet-content>
			</hlm-sheet>
			<button hlmButton color="primary" [brnDialogTriggerFor]="right">Open sheet</button>
		</docs-preview>
	`,
})
export class SheetBasicExample {}
