import { computed, Directive, effect, inject, input, TemplateRef, untracked } from '@angular/core';
import { provideExposesStateProviderExisting } from '../../../helpers/exposes-state';
import { CorDialog } from '../components/cor-dialog';
import { CorDialogRef } from '../classes/cor-dialog-ref';

@Directive({
	selector: '[corDialogPanel]',
	providers: [provideExposesStateProviderExisting(() => CorDialogPanel)],
})
export class CorDialogPanel<T> {
	private readonly _corDialog = inject(CorDialog, { optional: true });
	private readonly _corDialogRef = inject(CorDialogRef, { optional: true });
	private readonly _template = inject(TemplateRef);

	public readonly state = computed(() => this._corDialog?.stateComputed() ?? this._corDialogRef?.state() ?? 'closed');

	public readonly className = input<string | null | undefined>(undefined, {
		alias: 'class',
	});

	public readonly context = input<T | undefined>(undefined);

	constructor() {
		if (!this._corDialog) return;
		this._corDialog.registerTemplate(this._template);

		effect(() => {
			const context = this.context();
			if (!this._corDialog || !context) return;
			untracked(() => this._corDialog?.setContext(context));
		});

		effect(() => {
			if (!this._corDialog) return;
			const newClass = this.className();
			untracked(() => this._corDialog?.setPanelClass(newClass));
		});
	}
}
