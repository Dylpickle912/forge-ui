import { computed, Directive, inject, input, TemplateRef } from '@angular/core';
import { provideExposesStateProviderExisting } from '@forge-ui/ore/core';
import { OreDialog } from './ore-dialog';
import { OreDialogRef } from './ore-dialog-ref';

@Directive({
	selector: '[oreDialogContent]',
	providers: [provideExposesStateProviderExisting(() => OreDialogContent)],
})
export class OreDialogContent<T extends Record<string, unknown>> {
	private readonly _oreDialog = inject<OreDialog<unknown, T>>(OreDialog, { optional: true });
	private readonly _oreDialogRef = inject(OreDialogRef, { optional: true });
	private readonly _template = inject(TemplateRef);

	public readonly state = computed(() => this._oreDialog?.stateComputed() ?? this._oreDialogRef?.state() ?? 'closed');
	public readonly className = input<string | null | undefined>(undefined, { alias: 'class' });
	public readonly context = input<T | undefined>(undefined);

	constructor() {
		this._oreDialog?.registerContent(this._template, this.context, this.className);
	}
}
