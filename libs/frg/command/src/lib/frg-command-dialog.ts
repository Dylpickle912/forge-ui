import { BooleanInput } from '@angular/cdk/coercion';
import {
	booleanAttribute,
	ChangeDetectionStrategy,
	Component,
	computed,
	input,
	linkedSignal,
	output,
} from '@angular/core';
import { OreDialogState } from '@forge-ui/ore/dialog';
import { FrgDialogImports } from '@forge-ui/frg/dialog';
import { frg } from '@forge-ui/frg/utils';
import { ClassValue } from 'clsx';

@Component({
	selector: 'frg-command-dialog',
	imports: [FrgDialogImports],
	changeDetection: ChangeDetectionStrategy.OnPush,
	template: `
		<frg-dialog [state]="_state()" (stateChanged)="stateChanged($event)">
			<frg-dialog-content
				*frgDialogPortal="let ctx"
				[class]="_computedDialogContentClass()"
				[showCloseButton]="showCloseButton()"
			>
				<frg-dialog-header class="sr-only">
					<h2 frgDialogTitle>{{ title() }}</h2>
					<p frgDialogDescription>{{ description() }}</p>
				</frg-dialog-header>
				<ng-content />
			</frg-dialog-content>
		</frg-dialog>
	`,
})
export class FrgCommandDialog {
	public readonly title = input<string>('Command Palette');
	public readonly description = input<string>('Search for a command to run...');

	public readonly state = input<OreDialogState>('closed');
	protected readonly _state = linkedSignal(this.state);

	public readonly showCloseButton = input<boolean, BooleanInput>(false, { transform: booleanAttribute });

	public readonly dialogContentClass = input<ClassValue>('');
	protected readonly _computedDialogContentClass = computed(() => frg('w-96 p-0', this.dialogContentClass()));

	public readonly stateChange = output<OreDialogState>();

	protected stateChanged(state: OreDialogState) {
		this.stateChange.emit(state);
		this._state.set(state);
	}
}
